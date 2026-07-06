import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Transaction from './components/Transaction';
import SaldoBox from './components/SaldoBox';
import AddTransaction from './components/AddTransaction';

const initTransactions = [
    {
        'id': '619941539079',
        'tanggal': new Date("01 Nov 2021 9:30").getTime(),
        'keterangan': 'Gaji Bulanan',
        'nominal': 2500000,
    },
    {
        'id': '749179155708',
        'tanggal': new Date("23 Nov 2021 10:00").getTime(),
        'keterangan': 'Uang Lembur',
        'nominal': 750000,
    },
    {
        'id': '568004092688',
        'tanggal': new Date("24 Sept 2021 10:30").getTime(),
        'keterangan': 'Beli Sepatu',
        'nominal': -150000,
    },
];

let url = `https://dons-expense-tracker-default-rtdb.asia-southeast1.firebasedatabase.app/transaction.json`;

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

                const initTransactions = [];
                for (const key in responseData) {
                    initTransactions.push({
                        id: key,
                        tanggal: responseData[key].tanggal,
                        keterangan: responseData[key].keterangan,
                        nominal: responseData[key].nominal,
                    });
                }

                initTransactions.sort((a,b) => a.tanggal - b.tanggal);
                setTransactions(initTransactions);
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
        let url = `https://dons-expense-tracker-default-rtdb.asia-southeast1.firebasedatabase.app/transaction/${e.target.id}.json`;
        try {
            let response = await fetch(url, {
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