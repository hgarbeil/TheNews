import '../css/feedItemCard.css';

function FeedItemCard ({feedItem}) {


    return (
        <div className="item-card">
            <a href={feedItem.link} className="feeditem-link" target="_blank">{feedItem.title}</a>
            <div className="feeditem-date">{feedItem.pubDate}</div>
        </div>
    )

}

export default FeedItemCard