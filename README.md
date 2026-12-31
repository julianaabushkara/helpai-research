# HelpAI research

What makes older adults comfortable asking for help with everyday errands? This repository holds the research site and the interactive prototype for HelpAI, a proposed neighbourhood support service.

Independent academic project by Juliana Abu Shakra for Ethical Design in Human-AI Teams, University of Haifa, 2026.

## What is here

- `index.html`: the research site, with the problem, interview, design changes, ethics and limits.
- `interfaces.html`: every screen, what people can do there, and how the three views connect.
- `agent.html`: how the agent that presents the research works, changed and performed in testing.
- `video/`: the narrated two-minute animation.
- `present.html`: slides for the class presentation. Move with the arrow keys.
- `app/`: the clickable prototype, with older adult, helper and coordinator views.
- `app/logic.js`: the matching rules from the revised workflow.
- `images/`: the original flowcharts and wireframes.

## Run it

Open `index.html` in a browser. There is nothing to install or build.

To test the matching rules:

```bash
node app/logic.test.js
```

## Limits

This is a design proposal, not a running service, and it has not been evaluated with users. Matching uses fixed rules, not an AI model. All people and data in the prototype are made up, and entries stay in the visitor's browser.
