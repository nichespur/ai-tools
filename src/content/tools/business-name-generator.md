---
title: Business Name Generator
description: Generate short, memorable business name ideas from your industry and the tone you want, in a few seconds and for free.
keyword: business name generator
category: Naming
sample: true
faq:
  - q: Is the generator free?
    a: Yes. Enter your details and press Generate; there is nothing to sign up for.
  - q: Can I use the names it suggests?
    a: The names are ideas only. Check that a name is available as a domain and is not already a registered trademark before you use it.
tool:
  inputs:
    - name: industry
      label: Your industry
      kind: text
      max: 80
    - name: tone
      label: Tone
      kind: select
      options: [Playful, Professional, Bold]
  prompt: "Suggest {{industry}} business names in a {{tone}} tone. Each name must be short and easy to spell. Give a one-line reason for each."
  output:
    kind: list
    count: 5
---

This is a sample tool. Because it is marked `sample: true`, it carries `noindex`, it is left out of the sitemap, and the build warns while it is left in place.

## How to get good names

Name the industry in a few words, pick the tone that fits your brand, and press Generate. Run it several times: each run gives a different set. Shortlist the ones you like and check each for a free domain name.

## Make this tool your own

Edit this file: change the title, the inputs and the prompt, or copy it to a new file in `src/content/tools/` to add another tool. The file name is the tool's address. Delete this sample before you launch.
