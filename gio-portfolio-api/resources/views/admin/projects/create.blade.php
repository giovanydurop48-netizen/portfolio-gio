<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Tambah Project</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #0f172a;
            color: white;
        }

        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 40px 20px;
        }

        h1 {
            margin-bottom: 30px;
        }

        .card {
            background: #1e293b;
            border: 1px solid #334155;
            border-radius: 16px;
            padding: 30px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            font-weight: bold;
        }

        input,
        textarea {
            width: 100%;
            padding: 12px;
            border-radius: 8px;
            border: 1px solid #475569;
            background: #0f172a;
            color: white;
            outline: none;
        }

        textarea {
            min-height: 120px;
            resize: vertical;
        }

        input:focus,
        textarea:focus {
            border-color: #22d3ee;
        }

        .hint {
            margin-top: 6px;
            font-size: 12px;
            color: #94a3b8;
        }

        .buttons {
            display: flex;
            gap: 10px;
            margin-top: 30px;
        }

        button,
        .back {
            padding: 12px 18px;
            border-radius: 8px;
            border: none;
            cursor: pointer;
            font-weight: bold;
            text-decoration: none;
        }

        button {
            background: #22d3ee;
            color: #0f172a;
        }

        .back {
            background: #334155;
            color: white;
        }

        .errors {
            margin-bottom: 20px;
            padding: 15px;
            border-radius: 8px;
            background: #7f1d1d;
            color: #fecaca;
        }
    </style>
</head>

<body>

<div class="container">

    <h1>Tambah Project</h1>

    @if ($errors->any())
        <div class="errors">
            <strong>Ada kesalahan:</strong>

            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <div class="card">

        <form
            action="{{ route('admin.projects.store') }}"
            method="POST"
        >

            @csrf

            <div class="form-group">
                <label for="title">Judul Project</label>

                <input
                    type="text"
                    id="title"
                    name="title"
                    value="{{ old('title') }}"
                    placeholder="Contoh: Sistem Informasi Keuangan"
                    required
                >
            </div>

            <div class="form-group">
                <label for="category">Kategori</label>

                <input
                    type="text"
                    id="category"
                    name="category"
                    value="{{ old('category') }}"
                    placeholder="Contoh: Web Sistem Informasi"
                >
            </div>

            <div class="form-group">
                <label for="description">Deskripsi</label>

                <textarea
                    id="description"
                    name="description"
                    placeholder="Jelaskan project ini..."
                >{{ old('description') }}</textarea>
            </div>

            <div class="form-group">
                <label for="image">Nama Image</label>

                <input
                    type="text"
                    id="image"
                    name="image"
                    value="{{ old('image') }}"
                    placeholder="Contoh: hewan atau memo"
                >

                <div class="hint">
                    Untuk sementara isi dengan nama asset seperti
                    <b>hewan</b> atau <b>memo</b>.
                </div>
            </div>

            <div class="form-group">
                <label for="tech">Teknologi</label>

                <input
                    type="text"
                    id="tech"
                    name="tech"
                    value="{{ old('tech') }}"
                    placeholder="Laravel, PHP, MySQL"
                >

                <div class="hint">
                    Pisahkan teknologi dengan koma.
                </div>
            </div>

            <div class="form-group">
                <label for="github_url">GitHub URL</label>

                <input
                    type="url"
                    id="github_url"
                    name="github_url"
                    value="{{ old('github_url') }}"
                    placeholder="https://github.com/username/project"
                >
            </div>

            <div class="form-group">
                <label for="demo_url">Demo URL</label>

                <input
                    type="url"
                    id="demo_url"
                    name="demo_url"
                    value="{{ old('demo_url') }}"
                    placeholder="https://contoh.com"
                >
            </div>

            <div class="buttons">

                <a
                    href="{{ route('admin.projects.index') }}"
                    class="back"
                >
                    Kembali
                </a>

                <button type="submit">
                    Simpan Project
                </button>

            </div>

        </form>

    </div>

</div>

</body>
</html>