<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $categorySlug = $this->relationLoaded('category') ? $this->category?->slug : null;

        return [
            'id' => $this->slug,
            'slug' => $this->slug,
            'categoryId' => $categorySlug ?? $this->category_slug ?? (string) $this->category_id,
            'name' => $this->name,
            'description' => $this->description,
            'materials' => $this->materials,
            'alt' => $this->alt,
            'image' => $this->image,
            'price' => is_null($this->price) ? null : (float) $this->price,
            'currency' => $this->currency,
            'isDemo' => (bool) $this->is_demo,
            'category' => CategoryResource::make($this->whenLoaded('category')),
        ];
    }
}
