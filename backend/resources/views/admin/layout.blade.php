<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Admin') - Maison Seghir</title>
    <style>
        :root { --bg:#f6f3ee; --card:#fff; --ink:#2b2622; --muted:#6f675f; --line:#ddd4c8; --gold:#8a6a3d; --danger:#a33; }
        * { box-sizing:border-box; }
        body { margin:0; font-family:Georgia, "Times New Roman", serif; background:var(--bg); color:var(--ink); }
        a { color:var(--gold); text-decoration:none; }
        .shell { max-width:1100px; margin:0 auto; padding:24px; }
        .top { display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:24px; padding-bottom:16px; border-bottom:1px solid var(--line); }
        .brand { font-size:28px; letter-spacing:.02em; }
        .nav { display:flex; gap:14px; align-items:center; flex-wrap:wrap; }
        .card { background:var(--card); border:1px solid var(--line); border-radius:10px; padding:20px; }
        .grid { display:grid; gap:16px; }
        .stats { grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); margin-bottom:20px; }
        .stat strong { display:block; font-size:28px; margin-top:6px; }
        table { width:100%; border-collapse:collapse; }
        th,td { padding:10px 8px; border-bottom:1px solid var(--line); text-align:left; vertical-align:top; }
        th { color:var(--muted); font-size:13px; text-transform:uppercase; letter-spacing:.04em; }
        .btn, button.btn { display:inline-block; padding:10px 14px; border-radius:8px; border:1px solid var(--gold); background:var(--gold); color:#fff; font:inherit; cursor:pointer; }
        .btn--ghost { background:transparent; color:var(--gold); }
        .btn--danger { background:transparent; color:var(--danger); border-color:#d8bcbc; }
        .row { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
        .field { margin-bottom:14px; }
        label { display:block; margin-bottom:6px; font-size:14px; color:var(--muted); }
        input[type=text],input[type=email],input[type=password],input[type=number],select,textarea { width:100%; padding:10px 12px; border:1px solid var(--line); border-radius:8px; font:inherit; background:#fff; }
        textarea { min-height:90px; resize:vertical; }
        .cols { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:14px; }
        .muted { color:var(--muted); }
        .flash { padding:12px 14px; border-radius:8px; background:#eef6ea; border:1px solid #cfe0c6; margin-bottom:16px; }
        .errors { padding:12px 14px; border-radius:8px; background:#fbefef; border:1px solid #e7caca; margin-bottom:16px; }
        .check { display:flex; gap:8px; align-items:center; }
        .check input { width:auto; }
        h1,h2 { margin:0 0 14px; }
    </style>
</head>
<body>
<div class="shell">
    <div class="top">
        <div>
            <div class="brand">Maison Seghir</div>
            <div class="muted">Admin panel</div>
        </div>
        @auth
            <div class="nav">
                <a href="{{ route('admin.dashboard') }}">Dashboard</a>
                <a href="{{ route('admin.categories.index') }}">Categories</a>
                <a href="{{ route('admin.products.index') }}">Products</a>
                <form method="POST" action="{{ route('admin.logout') }}">
                    @csrf
                    <button class="btn btn--ghost" type="submit">Logout</button>
                </form>
            </div>
        @endauth
    </div>

    @if(session('status'))
        <div class="flash">{{ session('status') }}</div>
    @endif

    @if($errors->any())
        <div class="errors">
            <ul style="margin:0;padding-left:18px;">
                @foreach($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    @yield('content')
</div>
</body>
</html>
