import React from 'react'

const ListTransaction = ({transaction, onHapusTransaction}) => {
    const getTanggal = (tanggal) => {
        let dateObj = new Date(tanggal);
        const arrBulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun","Jul", "Ags", "Sep", "Okt", "Nov", "Des"];

        let bulan = arrBulan[dateObj.getMonth()];
        return `${dateObj.getDate()} ${bulan} ${dateObj.getFullYear()}`;
    }

    let classTransaction = transaction.nominal > 0 ? 'list-pemasukan' : 'list-pengeluaran';

  return (
    <div className={`list-transaction p-1 mb-2 ${classTransaction}`}>
        <div className='ms-2 d-flex flex-column'>
            <p className='m-0 fs-5'>{transaction.keterangan}</p>
            <small>{getTanggal(transaction.tanggal)}</small>
        </div>
        <p className='fs-5 mb-1 me-3 text'>Rp. {transaction.nominal.toLocaleString('id-ID')}</p>
        <span className='delete-icon' id={transaction.id} onClick={onHapusTransaction}>x</span>
    </div>
  )
}

export default ListTransaction;