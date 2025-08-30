
# PandaAI

Ollama API User Interface
With its sleek and intuitive interface, PandaAI simplifies the process of accessing and utilizing sophisticated AI models.

## Visuals
![alt text](image-1.png)
![alt text](image.png)
## Tech stack

- Ollama API
- React + Vite
- Redux-Toolkit (RTK)
- Node.js/Express
- MongoDB/Mongoose

## Features

- Select one of three models (Gemma, DeepSeek, Mistral)
- Ask a question (the Ask button is disabled until the text is in the input)
  - Other models tabs are disbled when the generator is thinking
  - the Ask button turns into a disabled button with a loading spiner
  - the logo and name have animation while the AI is thinking
- The responses are reversed so the newest is at the top
- There is an option to archive a response


# Getting started

- [ ] install [OLLAMA](https://ollama.com/)
- [ ] install [models](https://ollama.com/search)
- Gemma2

```
ollama run gemma2
```

- Deepseep-r1

```
ollama run deepseek-r1
```

- Mistral

```
ollama run mistral
```

- [ ] fork project from [GitLab](http://104.131.171.220/dwalker/ai-project) or GitHub
- [ ] cd into client, npm i
- [ ] cd into server, npm i
- [ ] add .env files

- client env

```
VITE_API_SERVER_URL=http://localhost:8222
VITE_PORT=3222
```

- server env

```
PORT=8222
MONGODB_URL=mongodb://localhost:27017/ai-ui
OLLAMA_API=http://localhost:11434/api/generate
```
# Additional LLM Information
### What is OLLAMA

Ollama is an open-source project focused on making large language models (LLMs) more accessible and customizable.

Here's a breakdown of its key aspects:

**Core Features:**

- **Open-Source & Community Driven:** Ollama is built with transparency in mind, allowing anyone to access its code, contribute improvements, and adapt it for their needs. This fosters collaboration and innovation within the AI community.
- **Model Hub:** Ollama provides a centralized platform (hub.o Llama.ai) where users can find, share, and explore various pre-trained LLMs from different creators.
- **Fine-Tuning & Customization:** Ollama simplifies the process of fine-tuning existing LLMs for specific tasks or domains. This allows users to tailor models to their unique applications and improve performance.
- **Hardware Agnostic:** Ollama aims to work seamlessly across diverse hardware platforms, from CPUs to GPUs and even specialized AI accelerators. This makes it more accessible to a wider range of developers and researchers.
- **Deployment Flexibility:** Ollama offers tools and guidance for deploying fine-tuned LLMs in various environments, including cloud services, on-premises servers, and edge devices.

**Strengths:**

- **Accessibility:** By being open-source and offering user-friendly tools, Ollama democratizes access to powerful LLMs, empowering individuals and organizations with limited resources.
- **Customization:** The fine-tuning capabilities enable users to create specialized models that are better suited for their specific use cases.
- **Community Support:** The active community surrounding Ollama provides a valuable resource for learning, troubleshooting, and sharing best practices.

**Potential Use Cases:**

- **Education:** Creating personalized learning experiences, developing interactive educational tools, and assisting with research tasks.
- **Business:** Automating customer service interactions, generating marketing content, analyzing data, and streamlining workflows.
- **Research:** Experimenting with new LLM architectures, evaluating different training techniques, and exploring the capabilities of AI.

**Overall:** Ollama is a promising platform that empowers individuals and organizations to leverage the power of LLMs in creative and practical ways. Its open-source nature, emphasis on customization, and active community contribute to its growing popularity and potential impact.








