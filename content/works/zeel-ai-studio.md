---
title: Zeel AI Studio
description: "How I built Zeel AI Studio, an AI interior design generator on PHP: async image jobs, polling, area editing, Product Finder and 3D models generation."
order: 1
category: AI platform
year: 2026
cover: /images/work/zeel-ai-studio/cover.png
ogImage: /images/work/zeel-ai-studio/og.png
stack:
  - PHP
  - MySQL
  - JavaScript
  - Three.js
  - GSAP
  - WebGL
  - API
  - Google Gemini
  - OpenAI GPT Image
  - AI search by image and text
  - Tripo3D
  - DigitalOcean Spaces
  - Stripe
  - YooKassa
  - Web design
links:
  - label: Website
    to: https://ai.zeelproject.com
---

Zeel AI Studio is an AI interior design generator built into Zeel Project, a library of 3D models, scenes and textures for interior designers. You describe a room, add furniture from the Zeel 3D catalog, your own uploads or earlier generations as references, and get a photorealistic render you can keep editing. I designed and built it end to end, from the generation backend to every screen in the app.

::work-images
:work-image{src="/images/work/zeel-ai-studio/01-home.png" alt="Zeel AI Studio home screen with the AI interior design generator prompt" wide}
:work-image{src="/images/work/zeel-ai-studio/02-features.png" alt="The AI render flow in four steps: pick real 3D models, set the scene, describe it and render in seconds" wide}
::

## Decisions

### A worker inside the request

A single generation takes 10 to 60 seconds, and the product lives inside an existing DataLife Engine site on PHP-FPM, with no long-running process, no Node and no job queue daemon. Instead of adding a queue, the generate endpoint does the work in the same PHP process. It validates the input, deducts credits atomically, inserts a `pending` row and sends the response with `fastcgi_finish_request()`. Then it turns on `ignore_user_abort(true)` and runs the worker. The browser gets a message id in milliseconds while the image is still being generated.

There's no Redis, no supervisor and no extra service to run. If a job fails, its credits are refunded. Every tool in the suite uses this pattern.

### Polling instead of WebSockets

PHP-FPM can't hold a socket open, so WebSockets would have meant a separate daemon or a paid push service. Server-sent events and long polling would keep one FPM worker busy per open tab for up to a minute, and a small pool could run dry and slow down the whole site.

A poll is a primary-key lookup that frees the worker right away. Job state lives in the database row, not in a connection, so a page reload loses nothing and pending jobs simply resume. The cost is at most three extra seconds on a 20 to 60 second job, which the progress bar already covers.

On top of that, completion callbacks fire only once, refunded credits show up live, hidden tabs stop polling, and the generation queue stays in sync across tabs through `BroadcastChannel`.

### One engine for every layout

The studio started as a chat thread and later gained a justified image grid with date grouping and multi-select. Both run on the same generation engine, which only talks to an input provider and a render target, so a new layout never touches generation code.

::work-images
:work-image{src="/images/work/zeel-ai-studio/03-studio-grid.png" alt="AI Studio image grid of generated living rooms with the prompt bar and its model, quality, style, room and light options" wide}
::

### Edits are generations too

The full-screen image viewer has Info, Edit, Variants and Assets tabs. In edit mode you mark areas with rectangles, pen strokes or shapes, and give each one its own note and references. The notes become numbered lines in the prompt, and the model also gets a guide image that shows where each area is. Undo and redo cover areas, references and settings.

Every edit is a normal generation with an edit flag, so it goes through the same credit check, worker and polling. Upscale, Expand, Relight, Restyle and Enhance are edit jobs too. Each image keeps its lineage, and an "Edited from" link walks back up the chain once the server confirms you can see the source.

::work-images
:work-image{src="/images/work/zeel-ai-studio/04-image-viewer.png" alt="Image viewer with the prompt, model, quality, size and aspect ratio of a generated living room"}
:work-image{src="/images/work/zeel-ai-studio/05-edit-areas.png" alt="Edit mode with two marked areas and the note: change the pillow color to burgundy"}
::

Color grading is the exception. It runs in the browser on WebGL, never touches the original and has a split view to compare the adjusted image with it.

::work-images
:work-image{src="/images/work/zeel-ai-studio/06-color-grading.png" alt="WebGL color grading with light and color sliders and an adjusted versus original split view" wide}
::

### One asset picker for every tool

Two separate drawers became one picker with Uploads, Workspace, Browse, Generations, Starred and Skills tabs. It's used in the studio, the viewer's edit mode, Compare, the tool pages and Product Finder. References keep a single order, and the worker sends them to the model in that order, so "reference image 2" in the prompt always means the second image.

::work-images
:work-image{src="/images/work/zeel-ai-studio/07-asset-picker.png" alt="Asset picker browsing Zeel 3D scenes with a bedroom and a house selected as references" wide}
::

### The model is fixed when the job is queued

Users choose GPT Image or Nano Banana for each generation. Tool pages like Realistic Render, Image Enhancer, Style Transfer and Exterior Design have their own model, quality, size and style settings, and Zeel's staff can send camera captures from 3ds Max straight to Realistic Render through the Zeel Connector plugin. The chosen model is saved on the job row, so changing the default model never affects a job that's already running.

::work-images
:work-image{src="/images/work/zeel-ai-studio/08-model-picker.png" alt="Model menu in the studio prompt bar with GPT Image and Nano Banana"}
:work-image{src="/images/work/zeel-ai-studio/09-tool-settings.png" alt="Tool page settings with model, quality, aspect ratio, image size and interior style presets"}
::

### Product Finder runs on its own path

Upload a room photo and Gemini lists the products in it with bounding boxes. Click a box, and the server crops that object and searches for it in the Zeel 3D library. Product Finder is free, so it's protected by rate limits instead of credits. It has its own table and worker, and it's pinned to Gemini, so changing the site's default model can't break it. The overlay and the crop share one check for which boxes are searchable, so they never disagree.

::work-images
:work-image{src="/images/work/zeel-ai-studio/10-product-finder.png" alt="Product Finder with seven products detected in a bedroom photo, each in a numbered bounding box" wide}
::

### A library that keeps its history

Generations are grouped by prompt. Any image can be opened, downloaded, starred, shared, compared or used as a reference for the next one, and its variants and edits stay linked to it.

::work-images
:work-image{src="/images/work/zeel-ai-studio/11-generations.png" alt="Generations library grouped by prompt, with a menu to download, star, share, compare or reuse an image" wide}
::

### Skills instead of one long system prompt

A skill is a reusable instruction attached to a generation. It replaces the long default system prompt with a short fixed core plus the skill's text. Zeel ships 14 skills, and users can write their own, upload them as Markdown or text files, or describe a look and let an AI builder write the instructions. Skill texts are stored privately on DigitalOcean Spaces, and messages only keep a reference to them.

::work-images
:work-image{src="/images/work/zeel-ai-studio/12-skills.png" alt="Skills page with the create with AI option that turns a short idea into full instructions" wide}
::

### 3D models from a photo or a prompt

3D Model Maker turns one image, up to four views of an object or a text prompt into a textured 3D model with Tripo3D. Models are saved as GLB files and shown in a self-hosted model viewer with a floor grid, an axis gizmo and textured, solid, normal and wireframe modes. Polygon and texture stats are read from the GLB header with HTTP range requests, so the viewer doesn't wait for the whole file. One timer polls all pending models together.

::work-images
:work-image{src="/images/work/zeel-ai-studio/13-3d-model-maker.png" alt="3D Model Maker showing a generated textured model on a floor grid with face and vertex counts" wide}
::

## Results

- 4,000+ users and 10,000+ generated images in the first two months.
- The staff-only 3ds Max plugin cut interior and exterior render time from 8 hours to 5 minutes.
- About 1,400 commits since March 2026. The studio, four tool pages, image operations, Skills, Product Finder, 3D Model Maker, Plan-to-3D and the 3ds Max plugin all shipped on the same worker and polling backbone, with no new infrastructure.
- Polling has needed one optimization so far: pausing in hidden tabs. No move to sockets and no rollback.
- Reload recovery works in every tool out of the box, because job state lives in the database.
