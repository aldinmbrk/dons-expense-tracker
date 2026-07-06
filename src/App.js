import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Transaction from './components/Transaction';
import SaldoBox from './components/SaldoBox';
import AddTransaction from './components/AddTransaction';

const BASE_URL = process.env.REACT_APP_FIREBASE_URL;
const url = `${BASE_URL}/transaction.json`;

const App = () => {
    const [transactions, setTransactions] = useState([]);
    const [submitCount, setSubmitCount] = useState(0);

    useEffect(() => {
        const myFetch = async () => {
            try {
                let response = await fetch(url);
                if(!response.ok) {
                    throw new Error(response.status);
                }
                let responseData = await response.json();

                const fetchedTransactions = [];
                for (const key in responseData) {
                    fetchedTransactions.push({
                        id: key,
                        tanggal: responseData[key].tanggal,
                        keterangan: responseData[key].keterangan,
                        nominal: responseData[key].nominal,
                    });
                }

                fetchedTransactions.sort((a,b) => a.tanggal - b.tanggal);
                setTransactions(fetchedTransactions);
            } catch (error) {
                console.log(`Terjadi gangguan dengan pesan: "${error}"`);
            }
        }
        myFetch();
    }, [submitCount]);

    const handleTambahTransaction = async (data) => {
        try {
            let response = await fetch(url,{
                method: 'POST',
                body: JSON.stringify(data)
            });
            if(!response.ok) {
                throw new Error(response.status);
            }
            setSubmitCount(submitCount + 1);
        } catch (error) {
            console.log(`Terjadi gangguan dengan pesan: "${error}"`);
        }
    }

    const handleHapusTransaction = async (e) => {
        let deleteUrl = `${BASE_URL}/transaction/${e.target.id}.json`;
        try {
            let response = await fetch(deleteUrl, {
                method: 'DELETE'
            });
            if(!response.ok) {
                throw new Error(response.status);
            }
            setSubmitCount(submitCount + 1);
        } catch (error) {
            console.log(`Terjadi gangguan dengan pesan: "${error}"`);
        }
    }

  return (
    <React.Fragment>
        <Header />
        <SaldoBox transactions={transactions} />
        <Transaction transactions={transactions} onHapusTransaction={handleHapusTransaction} />
        <AddTransaction onTambahTransaction={handleTambahTransaction} />
        <Footer />
    </React.Fragment>
  )
}

export default App