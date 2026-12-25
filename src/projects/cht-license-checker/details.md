State license applications are long and scored against published criteria, and a missing requirement costs points. In 2021, at Cognitive Harmony Technologies, I built a tool that found the requirements an application had missed, before it was submitted and while there was still time to fix it.

![An application PDF is converted to text, each section is matched against the state's scoring criteria, and the report shows which requirements are covered and which are missing](img/checker.webp)
*Concept diagram: from application PDF to a list of what's missing.*

It pulled the text out of application PDFs with Amazon Textract, matched each section against the state's scoring criteria with spaCy language models, and showed the results in a Vue web app.

More than 30 companies used it.
