import Image from "next/image";

export default function Home() {
  return (
 <>

    <div className="app-wrapper">

        {/* <!-- LEFT SIDEBAR --> */}
        <aside className="stories-sidebar">
            <div className="story-item" data-username="You" data-seen="true">
                <div className="add-story-btn">+</div>
                <div className="story-name">Add Story</div>
            </div>

            <div className="story-item" data-username="Leo" data-seen="false">
                <div className="story-avatar ring-unseen">
                    <img src="https://placehold.co/52x52/2dd4bf/ffffff?text=L" />
                </div>
                <div className="story-name unseen">Leo</div>
            </div>

            <div className="story-item" data-username="Sarah" data-seen="true">
                <div className="story-avatar ring-seen">
                    <img src="https://placehold.co/52x52/a78bfa/ffffff?text=S" />
                </div>
                <div className="story-name seen">Sarah</div>
            </div>

            <div className="story-item" data-username="Maria" data-seen="false">
                <div className="story-avatar ring-unseen">
                    <img src="https://placehold.co/52x52/fcd34d/1f2937?text=M" />
                </div>
                <div className="story-name unseen">Maria</div>
            </div>

            <div className="story-item" data-username="John" data-seen="true">
                <div className="story-avatar ring-seen">
                    <img src="https://placehold.co/52x52/60a5fa/ffffff?text=J" />
                </div>
                <div className="story-name seen">John</div>
            </div>

            <div className="story-item" data-username="Alex" data-seen="false">
                <div className="story-avatar ring-unseen">
                    <img src="https://placehold.co/52x52/9333ea/ffffff?text=A" />
                </div>
                <div className="story-name unseen">Alex</div>
            </div>
        </aside>

        {/* <!-- MAIN CONTENT --> */}
        <main className="main-content">
            <div className="container">
                <h2 className="mb-4 fw-bold">Your Feed</h2>

                <div id="story-preview" className="alert alert-info mb-4">
                    <strong>Click a story on the left to view it!</strong>
                    <p className="mb-0 mt-2" id="preview-text">This layout uses Bootstrap 5 + CSS + JS</p>
                </div>

                <div className="card mb-4">
                    <div className="card-body">
                        <h5 className="card-title">Welcome!</h5>
                        <p className="card-text">You now have an interface with left stories and right corner buttons.</p>
                    </div>
                </div>


                {/* <!-- SINGLE POST ADDED --> */}
                <div className="card mb-4 shadow-sm">
                    <div className="card-header bg-white d-flex align-items-center">
                        <img src="https://placehold.co/45x45/f87171/ffffff?text=U" className="rounded-circle me-3" />
                        <div>
                            <strong>Username</strong><br />
                            <small className="text-muted">2 hours ago</small>
                        </div>
                    </div>

                    <img src="https://placehold.co/800x450/000000/ffffff?text=POST+IMAGE" className="w-100" />

                    <div className="card-body">
                        <div className="d-flex gap-4 mb-3 align-items-center">
                            <svg className="icon-like awesome-icon" id="likeBtn" width="30" height="30" viewBox="0 0 24 24">
                                <path d="M12 21s-6-4.35-9-8.5S3 3 7.5 3 12 7 12 7s1.5-4 4.5-4S21 6 21 12.5 12 21 12 21z"
                                    fill="none" stroke="currentColor" stroke-width="2" />
                            </svg>

                            <svg className="icon-comment awesome-icon" id="commentBtn" width="30" height="30"
                                viewBox="0 0 24 24">
                                <path
                                    d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-11.6 3.7L3 21l1.5-4A8.5 8.5 0 1 1 21 11.5z"
                                    fill="none" stroke="currentColor" stroke-width="2" />
                            </svg>

                            <svg className="icon-share awesome-icon" id="shareBtn" width="30" height="30"
                                viewBox="0 0 24 24">
                                <path d="M4 12v8l6-4 6 4v-8L10 8zM10 2v6" fill="none" stroke="currentColor"
                                    stroke-width="2" />
                            </svg>
                        </div>

                        <p className="mb-1"><strong>123 likes</strong></p>

                        <p className="mb-1">
                            <strong>Username</strong> This is a sample post description showing how the UI will
                            look.<br />
                            <span className="text-primary">#style #newpost #bootstrapUI #webdesign</span>
                        </p>

                        <p className="text-muted mb-0" style={{cursor:"pointer"}}>View all 8 comments</p>
                    </div>
                </div>

            </div>


            {/* <!-- BIRD GRAPHICS ANIMATION --> */}
            <img src="https://placehold.co/50x50/87ceeb/ffffff?text=🐦" className="flying-bird" id="bird1" />
            <img src="https://placehold.co/50x50/ffb6c1/ffffff?text=🐤" className="flying-bird" id="bird2" />

            <style>

            </style>

        </main>
    </div>

    {/* <!-- RIGHT CORNER BUTTONS --> */}
    <div className="corner-buttons">
        <img src="https://placehold.co/60x60?text=Logo" className="logo mb-2" style={{width:'60px',height:'60px', borderRadius:'12px',objectFit:'cover', boxShadow:'0 2px 6px rgba(0,0,0,0.15)' }} />
        <div className="corner-btn chat" data-panel="chat-panel"><i className="fas fa-comment-dots"></i></div>
        <div className="corner-btn matches" data-panel="matches-panel"><i className="fas fa-heart"></i></div>
        <div className="corner-btn notify" data-panel="notify-panel"><i className="fas fa-bell"></i></div>
        <div className="corner-btn profile" data-panel="profile-panel"><i className="fas fa-user-circle"></i></div>
    </div>

    {/* <!-- INTERACTIVE SLIDE PANELS --> */}
    <div id="chat-panel" className="slide-panel">Chat messages will appear here...</div>
    <div id="matches-panel" className="slide-panel">Your matches will appear here...</div>
    <div id="notify-panel" className="slide-panel">Notifications will appear here...</div>
    <div id="profile-panel" className="slide-panel">Your profile info will appear here...</div>

    <style>

    </style>
    <div className="corner-btn matches"><i className="fas fa-heart"></i></div>
    <div className="corner-btn notify"><i className="fas fa-bell"></i></div>
    <div className="corner-btn profile"><i className="fas fa-user-circle"></i></div>
    


    



    {/* <!-- VERTICAL SWIPE STORIES --> */}
    <section className="stories-section" id="storyOverlay"
        style={{position:"fixed",top:"0",left:"0",width:"100%",height:"100vh",background:"#000",zIndex:"5000",display:"none"}} >
        <button id="closeStory"
            style={{position:"absolute",top:"15px",right:"15px",zIndex:"30",background:"rgba(255,255,255,0.8)",border:"none",padding:"8px 14px",borderRadius:"6px",fontWeight:"600",cursor:"pointer"}}>Close</button>
        <div className="story-progress-wrapper">
            <div className="story-progress-bar" id="storyProgress"></div>
        </div>

        <div className="stories-vertical-container" id="storiesContainer">
            <div className="story-card" data-index="0">Story 1</div>
            <div className="story-card" data-index="1">Story 2</div>
            <div className="story-card" data-index="2">Story 3</div>
            <div className="story-card" data-index="3">Story 4</div>
            <div className="story-card" data-index="4">Story 5</div>
        </div>
    </section>

    <style>
    </style>

    <script>
    </script>
    
 </>
  );
}
