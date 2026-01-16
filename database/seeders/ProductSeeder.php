<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
         Product::insert([
        [
            'name' => 'Burger Snack',
            'price' => 200,
            'image' => '/img/shope-1.png',
            'description' => 'this is sample description of a delicious meal',
            'category' => 'burger',
        ],
        [
            'name' => 'Family Pack',
            'price' => 200,
            'image' => '/img/shope-2.png',
            'description' => 'this is sample description of a delicious meal',
            'category' => 'burger',
        ],
        [
            'name' => 'Combo Burger',
            'price' => 200,
            'image' => '/img/shope-3.png',
            'description' => 'this is sample description of a delicious meal',
            'category' => 'burger',
        ],
        [
            'name' => 'Biff Burger',
            'price' => 200,
            'image' => '/img/shope-4.png',
            'description' => 'this is sample description of a delicious meal',
            'category' => 'burger',
        ],
        [
            'name' => 'Solo Combo',
            'price' => 200,
            'image' => '/img/shop-7.png',
            'description' => 'this is sample description of a delicious meal',
            'category' => 'pizza',
        ],
        [
            'name' => 'Cappuccino',
            'price' => 150,
            'image' => '/img/cf_product1.png',
            'description' => 'this is sample description of a delicious coffee',
            'category' => 'drinks',
        ],
        [
            'name' => 'Espresso',
            'price' => 150,
            'image' => '/img/cf_product2.png',
            'description' => 'this is sample description of a delicious coffee',
            'category' => 'drinks',
        ],
        [
            'name' => 'Americano',
            'price' => 150,
            'image' => '/img/cf_product3.png',
            'description' => 'this is sample description of a delicious coffee',
            'category' => 'drinks',
        ],
        [
            'name' => 'Caffe Latte',
            'price' => 150,
            'image' => '/img/cf_product4.png',
            'description' => 'this is sample description of a delicious coffee',
            'category' => 'drinks',
        ],
    ]);
    }
}
