import NewsFeedCard  from "../components/NewsFeedCard";
import FeedItemCard from "../components/FeedItemCard";
import '../css/home.css'
import {useState, useEffect} from "react"
import {getFeedItems, getJSON } from "../services/api";
import React from "react";
import { useParams } from "react-router-dom";



function Home () {
    

    const {fname} = useParams() ;
    

    const [clickedItem, setClickedItem] = useState(null) ;
    const [myFeedItems, setFeedItems] = useState(null) ;
    const [feedURL, setFeedURL] = useState(null) ;
    const [feedList, setFeedList] = useState([]) ;
    const [loading, setLoading] = useState(true) ;

   
    

    // const myFeeds = [
    //     {id:"1", name:"BBC", url:"https://feeds.bbci.co.uk/news/world/rss.xml", description:"BBC International News"},
    //     {id:"2", name:"Guardian", url:"https://www.theguardian.com/world/rss", description:"CBS International News"}

    // ];

    useEffect (()=>{
        
        const getNewFeeds = async ()=>{
            try {
            const newFeeds = await getJSON (fname+".json") ;
            console.log(newFeeds) ; 
            setFeedList(newFeeds) ;
            setFeedItems(null) ;
            if (clickedItem){
                clickedItem.classList.remove("selected") ;
            }
            } catch (error){
                console.log(error) ;

            } finally {
                setLoading(false) ;
            }

        }
        getNewFeeds() ;
    },[fname]) ;
    

    const loadFeedItems = async (myFeedURL)=>{
        if (!feedURL) return ;
        try {
            const feedXML = await getFeedItems (myFeedURL) ;
            console.log(feedXML) ;
            if (feedXML.length>0){
                console.log(feedXML) ;
                setFeedItems(feedXML) ;
            } else {
                setFeedItems(null) ;
            }
        } catch (error){
                console.log(error) ;
        }
    } ;
    

    function clickedFeed (event, value){
        if (clickedItem) {
            clickedItem.classList.remove("selected") ;
        }
        const myParent = event.target.parentElement ;
        const myURL = myParent.children[2].innerHTML ;
        // const myURL = event.target.value ;
        setFeedURL(myURL) ;
        loadFeedItems (myURL) ;
        myParent.classList.add("selected") ;
        setClickedItem (myParent) ;
        console.log (myURL) ;
        
        

    }
    

    return (
        <div className="top-feed">
            <div className="left-col">
                {loading && <div>Loading</div>}
                { feedList &&  (feedList.map((myFeed,index) => (
                    <NewsFeedCard feed={myFeed} clickFcn={clickedFeed} key={index}/>)
                ))}
            </div>
            <div className="right-col">
                {!myFeedItems && <div className="no-articles">No Articles Found</div>}
                {myFeedItems &&  (myFeedItems.map((myFeedItem,index) => (
                    <FeedItemCard feedItem={myFeedItem} key={index} />)))} 
            </div>
        </div>
    )
}

export default Home