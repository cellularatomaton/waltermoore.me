For the Workforce Development Institute I designed and built the MVP of a career coach for a New York workforce program. The client's site already ran on WordPress, so I shipped it as a plugin, with the pages laid out in Elementor.

## The chat

Each person gets one ongoing conversation. The first message opens a thread on the OpenAI Assistants API, and the plugin saves that thread to their WordPress account, so the coach still has the earlier conversation when they come back.

![How a chat message travels: the browser sends it to the WordPress plugin, which finds the person's saved thread, adds the message, starts a run on the OpenAI Assistants API, and passes back the reply once the browser's checks show the run has finished](img/chat-flow.webp)
*One message, from the browser to the assistant and back.*

I tested it on manually validated scenarios, debugged it through conversation traces and tool-call inspection, and tuned the system prompts to improve its answers.

## The records

The program serves two groups, so the data has two sides. Job seekers keep their goals, experience and education; employers keep their own goals and job openings. Both sides use the same skill and industry tags, so a person and a job are described in the same terms.

![The plugin's records: a job seeker has goals, experience and education; an employer has goals and job openings, and each opening links to a job description; skill and industry tags are shared by both sides](img/records.webp)
*The eight record types and how they connect.*

All eight record types extend one base class. It registers the type in WordPress, defines its fields, and gives it the same create, read, update and delete API, so adding a type means listing its fields instead of writing new endpoints.

Not everything needed a language model. For plain search I recommended Algolia, and left the groundwork for it in the plugin.

I handed the project over when the contract ended. I no longer have access to the running system, so I drew these diagrams from the plugin's code.
