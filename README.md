### simple persistent chatbot for local glm4.7-flash since llama-cpp does not have persistent chat feature
### this is v2 where i will be dealing with chat history storage

current features:
* stream reasoning and answer content from local model
* single source of truth - means chats only stored in db in backend, no need for storage at client side
* sidebar with all chat shown
* context is present, so chat can be continued from where left
* chat history is stored in db
* new chat can be created
* very simple interface, nothing complicated

screenshots:
![alt text](image.png)

bugs:
* still sometimes the JSON.parse breaks since there is sometimes formatting issue in the AI response, so should be fixed