
export const getJSON = async (JSONFile) => {

    try {
        const response = await fetch(JSONFile) ;
        return await response.json();  
    } catch (error) {
        console.log(error) ;
    }
               
}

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