<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    /**
     * Menampilkan semua project
     */
    public function index()
    {
        return response()->json(
            Project::latest()->get()
        );
    }

    /**
     * Menambahkan project baru melalui API
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|string',
            'tech' => 'nullable',
            'github_url' => 'nullable|url',
            'demo_url' => 'nullable|url',
        ]);

        $tech = null;

        if (!empty($validated['tech'])) {
            if (is_string($validated['tech'])) {
                $tech = array_map(
                    'trim',
                    explode(',', $validated['tech'])
                );
            } elseif (is_array($validated['tech'])) {
                $tech = $validated['tech'];
            }
        }

        $project = Project::create([
            'title' => $validated['title'],
            'category' => $validated['category'] ?? null,
            'description' => $validated['description'] ?? null,
            'image' => $validated['image'] ?? null,
            'tech' => $tech,
            'github_url' => $validated['github_url'] ?? null,
            'demo_url' => $validated['demo_url'] ?? null,
        ]);

        return response()->json([
            'message' => 'Project berhasil ditambahkan',
            'data' => $project,
        ], 201);
    }

    /**
     * Menampilkan satu project
     */
    public function show(Project $project)
    {
        return response()->json($project);
    }

    /**
     * Mengubah project
     */
    public function update(Request $request, Project $project)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|string',
            'tech' => 'nullable',
            'github_url' => 'nullable|url',
            'demo_url' => 'nullable|url',
        ]);

        $tech = null;

        if (!empty($validated['tech'])) {
            if (is_string($validated['tech'])) {
                $tech = array_map(
                    'trim',
                    explode(',', $validated['tech'])
                );
            } elseif (is_array($validated['tech'])) {
                $tech = $validated['tech'];
            }
        }

        $project->update([
            'title' => $validated['title'],
            'category' => $validated['category'] ?? null,
            'description' => $validated['description'] ?? null,
            'image' => $validated['image'] ?? null,
            'tech' => $tech,
            'github_url' => $validated['github_url'] ?? null,
            'demo_url' => $validated['demo_url'] ?? null,
        ]);

        return response()->json([
            'message' => 'Project berhasil diperbarui',
            'data' => $project->fresh(),
        ]);
    }

    /**
     * Menghapus project
     */
    public function destroy(Project $project)
    {
        $project->delete();

        return response()->json([
            'message' => 'Project berhasil dihapus',
        ]);
    }
}