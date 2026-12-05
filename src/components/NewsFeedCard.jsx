import Home from '../pages/Home'

function NewsFeedCard ({feed, clickFcn}){

    


    return (
        <div className="news-card"  onClick={clickFcn} value="{feed.url}">
            <div ><h2>{feed.name}</h2></div>
            <p>{feed.description}</p>
            <h5>{feed.rss_url}</h5>
        </div>
    )
}

export default NewsFeedCard