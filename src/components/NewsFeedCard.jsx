import Home from '../pages/Home'
import '../css/newsFeedCard.css'
function NewsFeedCard ({feed, clickFcn}){

    


    return (
        <div className="news-card"  >
            <div ><h2>{feed.name}</h2></div>
            <div className='feed-desc'>{feed.description}</div>
            <h5>{feed.rss_url}</h5>
            <button className="feed-button" onClick={clickFcn} value="{feed.url}">Get Items</button>
        </div>
    )
}

export default NewsFeedCard