export function getScriptChatSDO(cid, url) {
  return `DocsBotAI.init({
          id: "dLbpMCFxf0DU53JB0aBU/SmhZuWYmVHobe6FXWFh3",
          options: {
            customCSS:     ".docsbot-chat-header-content h1 { font-family: 'Montserrat', 'Arial', sans-serif; font-size: 18px; }.docsbot-chat-header-content span { font-size: 12px; }.docsbot-user-chat-message span,.docsbot-user-chat-message { color: #ffffff; /* Replace with your desired user text color */  }.docsbot-chat-bot-message { color: #000000; /* Replace with your desired bot text color */    }.docsbot-chat-suggested-questions-container button { font-family: 'Arial', sans-serif; font-size: 14px; color: #222 !important; }.docsbot-chat-bot-avatar-container { background-color: transparent !important; }.docsbot-chat-bot-avatar-icon { fill: #1474bd !important; color: #1474bd !important; }.docsbot-chat-suggested-questions-container	{position:relative;} svg.svg-inline--fa.fa-flag.fa-sm path{d:path('M 390.68687,68.890982 H 78.615845 A 38.011088,38.011088 0 0 0 40.604756,98.53963 L 2.403613,272.82047 v 0 a 57.016632,57.016632 0 0 0 55.686244,68.99012 H 166.2314 v 83.05423 a 57.016632,57.016632 0 0 0 57.01664,57.01663 h 7.60221 a 38.011088,38.011088 0 0 0 31.54921,-17.10498 l 80.77356,-122.96588 h 47.51385 a 57.016632,57.016632 0 0 0 57.01664,-57.01663 V 125.90761 A 57.016632,57.016632 0 0 0 390.68687,68.890982 Z M 230.85025,443.87037 h -7.60221 A 19.005544,19.005544 0 0 1 204.24249,424.86482 V 322.80505 A 19.005544,19.005544 0 0 0 185.23694,303.79951 H 58.089857 A 19.005544,19.005544 0 0 1 39.084313,280.61274 L 78.615845,106.90207 H 314.47464 V 317.10338 Z M 409.69242,284.79396 a 19.005544,19.005544 0 0 1 -19.00555,19.00555 H 352.67579 V 106.90207 h 38.01108 a 19.005544,19.005544 0 0 1 19.00555,19.00554 z')}svg.svg-inline--fa.fa-flag.fa-sm{transform: scale(1.5);}",
            hideSources: ['qa']
          },supportCallback: function (event, history) {
          event.preventDefault() // Optionally prevent default behavior opening the url.
          console.log(history) // Safely access the chat history.
          DocsBotAI.close() // Close the widget.
          window.location.replace('${url}/webplayer/latest/session.html?cid=${cid}&view.mobileMode=enabled&params.popup_window_id=chat_popup_windows_cloudsdo')
          }
          });`;
}
