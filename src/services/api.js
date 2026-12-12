const photo_key = 'k7jHnZe44uncpQ1QRXcGtO9q35J0Xiv7v7nJw3g3twk' ;
const secret_key = 'ptxvmBxFBo9HLREZxXySbMzV20xG3YsiEyKHfUZh9xE' ;

export const getPhoto = async () =>{
    const headers = {
        Authorization: `Client-ID ${photo_key}`,
    };
    const usURL = `https://api.unsplash.com/photos/random?query=Hawaii` ;
    try {
        const response = await fetch(usURL,{headers}) ;
        return await response.json();  
    } catch (error) {
        console.log(error) ;
    }

} ;

export const getJSON = async (JSONFile) => {
            
    try {
        const response = await fetch(JSONFile) ;
        return await response.json();  
    } catch (error) {
        console.log(error) ;
    }
               
} ;

export const getFeedItems = async (rssURL) => {
    const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
    const proxyUrl1 = 'https://proxy.cors.dev/' ;
    const targetUrl = rssURL ;
    let fetchUrl =`${proxyUrl1}${targetUrl}` ;
    //fetchUrl = `${proxyUrl1}`+encodeURIComponent(`${targetUrl}`);


    if (!targetUrl) return ;
    try {
        console.log(fetchUrl) ;
        const response = await fetch(fetchUrl);
        const rssText = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(rssText, 'text/xml');
        console.log(xmlDoc) ;
        const items = xmlDoc.getElementsByTagName('item');
        const feedItems = [];
        for (let i = 0; i < items.length; i++) {
            const title = items[i].getElementsByTagName('title')[0].textContent;
            const link = items[i].getElementsByTagName('link')[0].textContent;
            const pubDate = items[i].getElementsByTagName('pubDate')[0]?.textContent;
            feedItems.push({ title, link, pubDate });
    
        }

        return feedItems;
        
        
    } catch (error){
        console.log(error) ;
    }
};