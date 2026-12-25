In 2023 our accelerator's cohort was preparing applications for New Jersey state licenses. I built a bot at Cognitive Harmony Technologies that answered their questions about the application requirements from the state's own documents.

![Rules published as PDFs are converted to text and indexed in a vector store. A question goes to the chat agent, which looks up matching passages in the index and answers from them.](img/retrieval.webp)
*Concept diagram: answers come from the published rules.*

Each knowledge base lists a state's rules and regulations as PDFs. The bot downloads them, converts them to text and indexes them in a Chroma vector store with LangChain and OpenAI embeddings. It answers through a Flask webhook behind a Dialogflow CX agent, deployed on Google Cloud Run.
