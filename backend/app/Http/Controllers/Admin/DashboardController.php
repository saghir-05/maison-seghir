<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;

class DashboardController extends Controller
{
    public function __invoke()
    {
        return view('admin.dashboard', [
            'categoriesCount' => Category::count(),
            'productsCount' => Product::count(),
            'activeProductsCount' => Product::where('is_active', true)->count(),
            'demoProductsCount' => Product::where('is_demo', true)->count(),
        ]);
    }
}
