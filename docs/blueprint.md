# **App Name**: MailSummarizer

## Core Features:

- Email Listing: Display a list/table of emails received today, with columns for sender, subject, and date/time.
- Automated Email Retrieval: Use n8n to connect to a Gmail account, retrieve emails received today, and extract relevant information (sender, subject, content, date).
- Email Summarization: Use n8n and generative AI to generate a global summary of the emails, displayed in the web interface. The n8n workflow is a tool used by the front-end.
- Manual Email Response: Allow the user to manually enter a response to an email from within the web interface.
- Automated Email Response Generation: Use n8n and generative AI to generate an automated response to an email, with or without additional context provided by the user. This is exposed by an API and then consumed by the front end.
- Data Storage (JSON): Use n8n to save the extracted email data to a local JSON file.
- Email Sending: Use n8n to send email via the Gmail node when requested by the user via web interface. This feature calls an n8n API from the front end.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to inspire confidence and productivity.
- Background color: Light blue-gray (#ECEFF1) for a clean, professional backdrop.
- Accent color: Vibrant purple (#9C27B0) to draw attention to calls to action.
- Body font: 'PT Sans', a sans-serif font providing a balance of modernity and warmth for readability.
- Headline font: 'Space Grotesk', a modern sans-serif font providing a clear hierarchy for titles and sections.
- Use simple, professional icons to represent actions such as 'reply,' 'delete,' and 'summarize.'
- Maintain a clean and structured layout with clear separation between sections to enhance user experience.
- Incorporate subtle animations to indicate loading states and feedback for actions.