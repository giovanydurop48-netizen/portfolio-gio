<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Edit Project</title>

    <style>
        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: Arial, sans-serif;
            background: #020617;
            color: #e2e8f0;
        }

        .container {
            max-width: 850px;
            margin: 50px auto;
            padding: 0 20px;
        }

        .card {
            background: #0f172a;
            border: 1px solid #1e293b;
            border-radius: 18px;
            padding: 30px;
        }

        h1 {
            margin-top: 0;
            margin-bottom: 8px;
            color: white;
        }

        .subtitle {
            color: #94a3b8;
            margin-bottom: 30px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            font-weight: bold;
            color: #cbd5e1;
        }

        input,
        textarea {
            width: 100%;
            padding: 12px 14px;
            border-radius: 10px;
            border: 1px solid #334155;
            background: #020617;
            color: white;
            outline: none;
            font-size: 14px;
        }

        input:focus,
        textarea:focus {
            border-color: #22d3ee;
        }

        textarea {
            min-height: 130px;
            resize: vertical;
        }

        .help {
            margin-top: 6px;
            font-size: 12px;
            color: #64748b;
        }

        .error {
            margin-top: 6px;
            font-size: 13px;
            color: #f87171;
        }

        .actions {
            display: flex;
            gap: 12px;
            margin-top: 30px;
        }

        .btn {
            display: inline-block;
            padding: 12px 18px;
            border-radius: 10px;
            text-decoration: none;
            border: none;
            cursor: pointer;
            font-weight: bold;
            font-size: 14px;
        }

        .btn-primary {
            background: #22d3ee;
            color: #082f49;
        }

        .btn-primary:hover {
            background: #67e8f9;
        }

        .btn-secondary {
            background: #1e293b;
            color: #cbd5e1;
        }

        .btn-secondary:hover {
            background: #334155;
        }

        .required {
            color: #22d3ee;
        }
    </style>
</head>

<body>

<div class="container">

    <div class="card">

        <h1>Edit Project</h1>

        <p class="subtitle">
            Perbarui informasi project portfolio kamu.
        </p>

        <form
            action="{{ route('admin.projects.update', $project) }}"
            method="POST"
        >
            @csrf
            @method('PUT')

            {{-- Judul --}}
            <div class="form-group">
                <label for="title">
                    Judul Project <span class="required">*</span>
                </label>

                <input
                    type="text"
                    id="title"
                    name="title"
                    value="{{ old('title', $project->title) }}"
                    required
                >

                @error('title')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            {{-- Kategori --}}
            <div class="form-group">
                <label for="category">
                    Kategori
                </label>

                <input
                    type="text"
                    id="category"
                    name="category"
                    value="{{ old('category', $project->category) }}"
                    placeholder="Contoh: Web Sistem Informasi"
                >

                @error('category')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            {{-- Deskripsi --}}
            <div class="form-group">
                <label for="description">
                    Deskripsi
                </label>

                <textarea
                    id="description"
                    name="description"
                    placeholder="Jelaskan project ini..."
                >{{ old('description', $project->description) }}</textarea>

                @error('description')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            {{-- Image --}}
            <div class="form-group">
                <label for="image">
                    Nama Image
                </label>

                <input
                    type="text"
                    id="image"
                    name="image"
                    value="{{ old('image', $project->image) }}"
                    placeholder="Contoh: hewan atau memo"
                >

                <div class="help">
                    Isi dengan nama image yang digunakan React, misalnya
                    <strong>hewan</strong> atau <strong>memo</strong>.
                </div>

                @error('image')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            {{-- Tech --}}
            <div class="form-group">
                <label for="tech">
                    Teknologi
                </label>

                <input
                    type="text"
                    id="tech"
                    name="tech"
                    value="{{ old('tech', is_array($project->tech) ? implode(', ', $project->tech) : $project->tech) }}"
                    placeholder="Contoh: Laravel, PHP, MySQL"
                >

                <div class="help">
                    Pisahkan setiap teknologi dengan koma.
                </div>

                @error('tech')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            {{-- GitHub --}}
            <div class="form-group">
                <label for="github_url">
                    GitHub URL
                </label>

                <input
                    type="url"
                    id="github_url"
                    name="github_url"
                    value="{{ old('github_url', $project->github_url) }}"
                    placeholder="https://github.com/username/project"
                >

                @error('github_url')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            {{-- Demo --}}
            <div class="form-group">
                <label for="demo_url">
                    Demo URL
                </label>

                <input
                    type="url"
                    id="demo_url"
                    name="demo_url"
                    value="{{ old('demo_url', $project->demo_url) }}"
                    placeholder="https://example.com"
                >

                @error('demo_url')
                    <div class="error">{{ $message }}</div>
                @enderror
            </div>

            {{-- Tombol --}}
            <div class="actions">

                <button
                    type="submit"
                    class="btn btn-primary"
                >
                    Simpan Perubahan
                </button>

                <a
                    href="{{ route('admin.projects.index') }}"
                    class="btn btn-secondary"
                >
                    Batal
                </a>

            </div>

        </form>

    </div>

</div>

</body>
</html>