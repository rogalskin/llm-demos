### LLM Demos

A place to explore some work with LLMs.

Start with [this data](https://raw.githubusercontent.com/dwillis/jour405/refs/heads/main/data/md_pres_county.csv).

### Maryland election results website

Run the website locally with Python 3:

```sh
python md-results/app.py
```

Then open http://127.0.0.1:8000/. To make it available on a network interface, pass `--host 0.0.0.0`.

### My conversation with chatGPT: https://chatgpt.com/share/e/6b0dd63f-6180-8326-ac75-33da5c132f56

### My site worked pretty well as is. It gave me the candidates with some minimalistic color-coded dots next to the candiadtes and same-colored bars that stretched out to show the percentage for each.

### However, there were some issues when I tried to get the model to update for parties. It suggested Ellis was a Libertarian and White was in the Green Party and asked me if it was correct, I had to go in and fix that. Once those changes were made, it looked different. It did what I wanted, parties were next to it, and there was a little subtext naming the winner at the top of the county part.

### This would be really helpful to pull together a collection of files (say, files related to sexual improprieties of the rich and powerful) and display them. There could be search bars for common terms, there could be some potentially interactive pieces. Other similar tasks, where the point is to show simple stuff in a simple way that will resonate with people, will work, too. 