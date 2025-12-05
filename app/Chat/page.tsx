export default function ChatPage() {
  return (
    <>  
    <div id="chat-container" className="chat-container d-flex">

            <div className="chat-list">
                <div className="chat-list-header">
                    <h5 className="fw-bold mb-0">Direct Messages</h5>
                    <button className="btn btn-sm text-primary"><i className="fas fa-edit"></i></button>
                </div>

                <div id="chat-list-items">

                    <div className="list-item active-chat" data-user="Julia">
                        <div className="list-avatar"><img src="https://placehold.co/45x45/5533ff/fff?text=J" /></div>
                        <div className="list-info">
                            <strong>Julia</strong>
                            <small>You: Good luck! Send pictures! 📸</small>
                        </div>
                        <div className="unread-dot hidden"></div>
                    </div>

                    <div className="list-item" data-user="Alex">
                        <div className="list-avatar"><img src="https://placehold.co/45x45/2dd4bf/fff?text=A" /></div>
                        <div className="list-info">
                            <strong>Alex</strong>
                            <small className="text-dark fw-bold">Check out this rare finch!</small>
                        </div>
                        <div className="unread-dot"></div>
                    </div>

                    <div className="list-item" data-user="Pablo">
                        <div className="list-avatar"><img src="https://placehold.co/45x45/f43f5e/fff?text=P" /></div>
                        <div className="list-info">
                            <strong>Pablo</strong>
                            <small>The new post is stunning.</small>
                        </div>
                        <div className="unread-dot hidden"></div>
                    </div>
                </div>
            </div>

            <div className="conversation-box">
                <div className="conversation-header">
                    <img id="convo-avatar" src="https://placehold.co/40x40/5533ff/fff?text=J" />
                    <h6 className="mb-0 fw-bold" id="convo-name">Julia</h6>
                </div>

                <div className="messages-area" id="messages-area">
                    <div className="message other">
                        <div className="message-bubble">Hey! Did you see the Blue Jay sighting? 🐦</div>
                    </div>
                    <div className="message me">
                        <div className="message-bubble">Yes, it was incredible! I wish I had my camera ready.</div>
                    </div>
                    <div className="message other">
                        <div className="message-bubble">The light was perfect! I'm out spotting today, wish me luck!</div>
                    </div>
                    <div className="message me">
                        <div className="message-bubble">Good luck! Send pictures! 📸</div>
                    </div>
                </div>

                <div className="chat-input-bar">
                    <input type="text" placeholder="Send a chirp..." />
                    <button><i className="fas fa-paper-plane"></i></button>
                </div>
            </div>

        </div>
    </>
  ) ; }