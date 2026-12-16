<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Admin Login - Maison Seghir</title>
    <style>
        :root { --bg:#f6f3ee; --card:#fff; --ink:#2b2622; --muted:#6f675f; --line:#ddd4c8; --gold:#8a6a3d; }
        * { box-sizing:border-box; } body { margin:0; font-family:Georgia,"Times New Roman",serif; background:var(--bg); color:var(--ink); }
        .wrap { min-height:100vh; display:grid; place-items:center; padding:24px; }
        .card { width:min(420px,100%); background:var(--card); border:1px solid var(--line); border-radius:12px; padding:28px; }
        h1 { margin:0 0 6px; font-size:32px; } p { color:var(--muted); margin:0 0 20px; }
        label { display:block; margin-bottom:6px; font-size:14px; color:var(--muted); }
        input { width:100%; padding:11px 12px; border:1px solid var(--line); border-radius:8px; font:inherit; margin-bottom:14px; }
        button { width:100%; padding:12px 14px; border-radius:8px; border:1px solid var(--gold); background:var(--gold); color:#fff; font:inherit; cursor:pointer; }
        .errors { padding:12px 14px; border-radius:8px; background:#fbefef; border:1px solid #e7caca; margin-bottom:16px; }
    </style>
</head>
<body>
<div class="wrap">
    <div class="card">
        <h1>Maison Seghir</h1>
        <p>Admin login</p>

        @if($errors->any())
            <div class="errors">
                @foreach($errors->all() as $error)
                    <div>{{ $error }}</div>
                @endforeach
            </div>
        @endif

        <form method="POST" action="{{ route('admin.login.store') }}">
            @csrf
            <label for="email">Email</label>
            <input id="email" type="email" name="email" value="{{ old('email') }}" required autofocus>

            <label for="password">Password</label>
            <input id="password" type="password" name="password" required>

            <button type="submit">Log in</button>
        </form>
    </div>
</div>
</body>
</html>
