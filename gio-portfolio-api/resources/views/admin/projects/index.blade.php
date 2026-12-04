<!DOCTYPE html>

<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

```
<title>Admin Project</title>

<style>
    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
        font-family: Arial, sans-serif;
        background: #020617;
        color: #f8fafc;
    }

    .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 40px 20px;
    }

    /* HEADER */
    .header {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: 20px;
        margin-bottom: 28px;
    }

    h1 {
        margin: 0;
        font-size: 32px;
        font-weight: 800;
    }

    .subtitle {
        margin: 8px 0 0;
        color: #94a3b8;
        font-size: 15px;
    }

    /* BUTTON */
    .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 11px 16px;
        border-radius: 10px;
        text-decoration: none;
        border: none;
        cursor: pointer;
        font-weight: 700;
        font-size: 14px;
        transition: 0.2s ease;
    }

    .btn-add {
        background: #22d3ee;
        color: #082f49;
        white-space: nowrap;
    }

    .btn-add:hover {
        background: #67e8f9;
        transform: translateY(-1px);
    }

    .btn-edit {
        background: #facc15;
        color: #422006;
    }

    .btn-edit:hover {
        background: #fde047;
    }

    .btn-delete {
        background: #ef4444;
        color: white;
    }

    .btn-delete:hover {
        background: #f87171;
    }

    /* SUCCESS MESSAGE */
    .alert-success {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 22px;
        padding: 14px 16px;
        border: 1px solid rgba(34, 197, 94, 0.3);
        border-radius: 12px;
        background: rgba(34, 197, 94, 0.1);
        color: #86efac;
        font-size: 14px;
        font-weight: 600;
    }

    /* TABLE */
    .table-wrapper {
        overflow-x: auto;
        background: #0f172a;
        border: 1px solid #1e293b;
        border-radius: 18px;
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
    }

    table {
        width: 100%;
        border-collapse: collapse;
        min-width: 850px;
    }

    th,
    td {
        padding: 17px 18px;
        text-align: left;
        border-bottom: 1px solid #1e293b;
    }

    th {
        background: #111c31;
        color: #67e8f9;
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 0.04em;
    }

    td {
        color: #cbd5e1;
        font-size: 14px;
        vertical-align: middle;
    }

    tbody tr {
        transition: 0.2s ease;
    }

    tbody tr:hover {
        background: rgba(30, 41, 59, 0.55);
    }

    tr:last-child td {
        border-bottom: none;
    }

    .project-title {
        color: white;
        font-weight: 700;
    }

    .project-id {
        color: #64748b;
        font-size: 12px;
    }

    /* BADGES */
    .badge-wrapper {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    .badge {
        display: inline-flex;
        align-items: center;
        padding: 6px 10px;
        border-radius: 999px;
        background: rgba(34, 211, 238, 0.08);
        border: 1px solid rgba(34, 211, 238, 0.15);
        color: #67e8f9;
        font-size: 12px;
        white-space: nowrap;
    }

    /* ACTIONS */
    .actions {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .actions form {
        margin: 0;
    }

    /* EMPTY */
    .empty {
        padding: 60px 30px;
        text-align: center;
        color: #64748b;
    }

    .empty-title {
        color: #cbd5e1;
        font-size: 18px;
        font-weight: 700;
        margin-bottom: 8px;
    }

    .empty-text {
        margin: 0;
        font-size: 14px;
    }

    /* MOBILE */
    @media (max-width: 700px) {
        .container {
            padding: 25px 14px;
        }

        .header {
            flex-direction: column;
            align-items: stretch;
        }

        .header .btn-add {
            width: 100%;
        }

        h1 {
            font-size: 26px;
        }

        .actions {
            flex-direction: column;
            align-items: stretch;
        }

        .actions .btn,
        .actions form,
        .actions form button {
            width: 100%;
        }
    }
</style>
```

</head>

<body>

<div class="container">

```
{{-- HEADER --}}
<div class="header">

    <div>
        <h1>Admin Project</h1>

        <p class="subtitle">
            Kelola project yang tampil pada portfolio.
        </p>
    </div>

    <a
        href="{{ route('admin.projects.create') }}"
        class="btn btn-add"
    >
        + Tambah Project
    </a>

</div>


{{-- SUCCESS MESSAGE --}}
@if (session('success'))

    <div class="alert-success">
        ✓ {{ session('success') }}
    </div>

@endif


{{-- TABLE --}}
<div class="table-wrapper">

    @if ($projects->count() > 0)

        <table>

            <thead>
                <tr>
                    <th>No</th>
                    <th>Project</th>
                    <th>Kategori</th>
                    <th>Teknologi</th>
                    <th>Aksi</th>
                </tr>
            </thead>

            <tbody>

                @foreach ($projects as $project)

                    <tr>

                        {{-- NOMOR --}}
                        <td>
                            {{ $loop->iteration }}
                        </td>


                        {{-- PROJECT --}}
                        <td>
                            <div class="project-title">
                                {{ $project->title }}
                            </div>

                            <div class="project-id">
                                ID: {{ $project->id }}
                            </div>
                        </td>


                        {{-- KATEGORI --}}
                        <td>

                            @if ($project->category)

                                <span class="badge">
                                    {{ $project->category }}
                                </span>

                            @else

                                <span class="project-id">
                                    Tanpa kategori
                                </span>

                            @endif

                        </td>


                        {{-- TEKNOLOGI --}}
                        <td>

                            @if ($project->tech)

                                <div class="badge-wrapper">

                                    @foreach ($project->tech as $technology)

                                        <span class="badge">
                                            {{ $technology }}
                                        </span>

                                    @endforeach

                                </div>

                            @else

                                <span class="project-id">
                                    Belum diisi
                                </span>

                            @endif

                        </td>


                        {{-- AKSI --}}
                        <td>

                            <div class="actions">

                                {{-- EDIT --}}
                                <a
                                    href="{{ route('admin.projects.edit', $project) }}"
                                    class="btn btn-edit"
                                >
                                    Edit
                                </a>


                                {{-- HAPUS --}}
                                <form
                                    action="{{ route('admin.projects.destroy', $project) }}"
                                    method="POST"
                                    onsubmit="return confirm('Yakin ingin menghapus project ini?')"
                                >

                                    @csrf

                                    @method('DELETE')

                                    <button
                                        type="submit"
                                        class="btn btn-delete"
                                    >
                                        Hapus
                                    </button>

                                </form>

                            </div>

                        </td>

                    </tr>

                @endforeach

            </tbody>

        </table>

    @else

        <div class="empty">

            <div class="empty-title">
                Belum ada project
            </div>

            <p class="empty-text">
                Tambahkan project pertama kamu menggunakan tombol
                "Tambah Project".
            </p>

        </div>

    @endif

</div>
```

</div>

</body>
</html>
