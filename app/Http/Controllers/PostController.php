<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PostController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function index(Request $request)
    {
        $posts = Post::all();
        return Inertia::render('Posts/Index',  props: ['posts' => $posts]);
    }
    public function create(Request $request)
    {
        return Inertia::render('Posts/Create',);
    }
}
