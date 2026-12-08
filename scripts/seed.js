
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

const Rol = require('../models/rol');
const Categoria = require('../models/categoria');
const Producto = require('../models/producto');
const Usuario = require('../models/usuario');

// Demo data for local and educational use.

const roles = [
    'Cliente',
    'Dueño',
    'Administrador',
    'Cajero Virtual',
    'Encargado Despachos'
];

const categorias = [
    'Hamburguesas',
    'Combos',
    'Bebidas',
    'Especialidades',
    'Otros'
];

// Nombre, categoría, precio, imagen, descripción, destacado
const productos = [
    [
        'Hamburguesa Clásica', 'Hamburguesas', 8990,
        'Hamburguesa Clásica.jpeg',
        'Pan brioche artesanal, carne de res, queso cheddar, lechuga y tomate.',
        true
    ],
    [
        'Hamburguesa BBQ', 'Hamburguesas', 9990,
        'Hamburguesa BBQ.jpeg',
        'Hamburguesa de res con queso, tocino y salsa BBQ.',
        true
    ],
    [
        'Hamburguesa Italiana Gourmet', 'Hamburguesas', 10990,
        'Hamburguesa Italiana Gourmet.jpeg',
        'Hamburguesa gourmet con palta, tomate y mayonesa.',
        true
    ],
    [
        'Combo Clásico', 'Combos', 12990,
        'Combo Clásico.jpg',
        'Hamburguesa clásica acompañada de papas fritas y bebida.',
        true
    ],
    [
        'Combo BBQ', 'Combos', 13990,
        'Combo BBQ.jpg',
        'Hamburguesa BBQ acompañada de papas fritas y bebida.',
        true
    ],
    [
        'Combo Familiar', 'Combos', 24990,
        'Combo Familiar.jpeg',
        'Selección de hamburguesas y acompañamientos para compartir.',
        true
    ],
    [
        'Combo Empanaditas y Papas', 'Combos', 8990,
        'Combo Empanaditas Papas.jpg',
        'Empanaditas de queso acompañadas de papas fritas.',
        false
    ],
    [
        'Combo Papas y Bebida', 'Combos', 6990,
        'Combo Papas Bebida.jpeg',
        'Papas fritas acompañadas de una bebida refrescante.',
        false
    ],
    [
        'Papas Fritas Medianas', 'Otros', 5990,
        'Papas Fritas Medianas.jpeg',
        'Papas seleccionadas, aceite vegetal premium y sal marina.',
        false
    ],
    [
        'Papas Fritas Grandes', 'Otros', 7990,
        'Papas Fritas Grandes.jpeg',
        'Porción grande de papas fritas crujientes.',
        false
    ],
    [
        'Empanaditas de Queso', 'Especialidades', 4990,
        'Empanaditas de Queso.jpeg',
        'Empanaditas doradas con relleno de queso.',
        false
    ],
    [
        'Coca-Cola 350 cc', 'Bebidas', 1990,
        'CocaCola350cc.jpeg',
        'Bebida Coca-Cola de 350 cc.',
        false
    ],
    [
        'Sprite Zero 350 cc', 'Bebidas', 1990,
        'SpriteZero350cc.jpeg',
        'Bebida Sprite Zero de 350 cc.',
        false
    ],
    [
        'Mojito', 'Bebidas', 3990,
        'Mojito1.jpg',
        'Bebida refrescante con limón y menta.',
        false
    ]
];

async function seed() {
    const uri = process.env.MONGODB_URI;

    // Prevent accidental execution against remote databases.
    if (uri !== 'mongodb://127.0.0.1:27017/bd-bigbite') {
        throw new Error('Seed is restricted to the local Big Bite database.');
    }

    await mongoose.connect(uri);
    console.log('Connected to MongoDB.');

    const roleMap = {};
    const categoryMap = {};

    // Create missing roles.
    for (const nombre of roles) {
        roleMap[nombre] = await Rol.findOneAndUpdate(
            { nombre },
            { $setOnInsert: { nombre } },
            { upsert: true, new: true }
        );
    }

    console.log('Roles initialized.');

    // Create missing categories.
    for (const nombre of categorias) {
        categoryMap[nombre] = await Categoria.findOneAndUpdate(
            { nombre },
            { $setOnInsert: { nombre } },
            { upsert: true, new: true }
        );
    }

    console.log('Categories initialized.');

    // Create missing products without overwriting existing data.
    for (const item of productos) {
        const [
            nombre,
            categoria,
            precio,
            imagen,
            descripcion,
            destacado
        ] = item;

        await Producto.updateOne(
            { nombre },
            {
                $setOnInsert: {
                    nombre,
                    descripcion,
                    precio,
                    stock: 50,
                    img: 'img/productos/' + encodeURIComponent(imagen),
                    esta_activo: true,
                    es_destacado: destacado,
                    categoria: categoryMap[categoria]._id
                }
            },
            { upsert: true }
        );

        console.log('Product ready: ' + nombre);
    }

    // Create local demo accounts.
    const cuentas = [
        {
            email: 'admin@bigbite.test',
            nombre_completo: 'Administrador Demo',
            rol: 'Administrador'
        },
        {
            email: 'cliente@bigbite.test',
            nombre_completo: 'Cliente Demo',
            rol: 'Cliente'
        },
        {
            email: 'cocina@bigbite.test',
            nombre_completo: 'Cocina Demo',
            rol: 'Cajero Virtual'
        },
        {
            email: 'despachos@bigbite.test',
            nombre_completo: 'Despachos Demo',
            rol: 'Encargado Despachos'
        }
    ];

    for (const cuenta of cuentas) {
        const existente = await Usuario.findOne({
            email: cuenta.email
        });

        if (existente) {
            console.log('Account already exists: ' + cuenta.email);
            continue;
        }

        const password =
            'Bb1!' + crypto.randomBytes(12).toString('hex');

        const hash = await bcrypt.hash(password, 10);

        await Usuario.create({
            email: cuenta.email,
            nombre_completo: cuenta.nombre_completo,
            hash_pass: hash,
            rol: roleMap[cuenta.rol]._id,
            email_confirmado: true
        });

        console.log('\nDemo account created');
        console.log('Email: ' + cuenta.email);
        console.log('Password: ' + password);
    }

    console.log('\nBig Bite demo database initialized successfully.');
}

seed()
    .catch(error => {
        console.error('Seed error:', error.message);
        process.exitCode = 1;
    })
    .finally(async () => {
        await mongoose.disconnect();
    });
