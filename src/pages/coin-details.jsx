import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router'
import Spinner from '../components/Spinner';
import CoinChart from '../components/CoinChart';

const API_URL = import.meta.env.VITE_COIN_API_URL

export const CoinDetailsPage= () => {
    const [coin,setCoin] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const {id} = useParams();

    useEffect(() => {
        const fetchCoin = async() =>{
            try{
                const res = await fetch(`${API_URL}/${id}`);
                if(!res.ok) throw new Error('Failed to fetch data');
                const data = await res.json();
                console.log(data);
                setCoin(data);
            }catch(err){
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchCoin();
    }, [id]) 

  return (
    <div className='coin-details-container'>
        <Link to='/'>Back to home</Link>

        <h1 className='coin-details-title'>
            {coin ? `${coin.name} (${coin.symbol.toUpperCase()})` : 'Coin Details'}
        </h1>
        {loading && <div><Spinner color='red'/></div>}
        {error && <p> ❌{error}</p>}
        {!loading && !error && ( 
            <>
                <img src={coin.image.large} alt={coin.name} className='coin-details-image'/>
                <p>{coin.description.en.split('. ')[0] + '.'}</p>
                
                <div className="coin-details-info">
                    <h3>Rank: #{coin.market_cap_rank}</h3>
                    <h3>Current Price: ₹ {coin.market_data.current_price.inr.toLocaleString()}</h3>
                    <h4>Market Cap: ₹ {coin.market_data.market_cap.inr.toLocaleString()}</h4>
                    <h4>24h high: ₹ {coin.market_data.high_24h.inr.toLocaleString()}</h4>
                    <h4>24h low: ₹ {coin.market_data.low_24h.inr.toLocaleString()}</h4>
                    <h4>Price change 24h: {coin.market_data.price_change_24h.toFixed(2)}%</h4>
                    <h4>Circulating supply: {' '} {coin.market_data.circulating_supply.toLocaleString()}</h4>
                    <h4>Total supply: {' '} {coin.market_data.total_supply.toLocaleString() || 'N/A'}</h4>
                    <h4>All time high: ₹ {coin.market_data.ath.inr.toLocaleString()} on {' '}{new Date(coin.market_data.ath_date.inr).toLocaleDateString()}</h4>
                    <h4>All time low: ₹ {coin.market_data.atl.inr.toLocaleString()} on {' '}{new Date(coin.market_data.atl_date.inr).toLocaleDateString()}</h4>
                    <h4>Last updated: {' '}{new Date(coin.last_updated).toLocaleDateString()}</h4>
                </div>

                <CoinChart coinId={coin.id}/>

                <div className="coin-details-links">
                    {coin.links.homepage[0] &&
                    <p>Website: <a href={coin.links.homepage[0]} target="_blank" rel="noopener noreferrer">{coin.links.homepage[0]}</a></p>}
                    {coin.links.blockchain_site[0] && (
                        <p>🧩: <a href={coin.links.blockchain_site[0]} target="_blank" rel="noopener noreferrer">Blockchain explorer</a></p>
                    )}
                    {coin.categories.length > 0 && (
                        <p><b>Categories:</b> {coin.categories.join(', ')}</p>
                    )}
                </div>
            </>
        )}
        {!loading && !error && !coin && <p>❌ Coin not found</p>}
    </div>
  )
}
