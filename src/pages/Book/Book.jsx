import React, { useEffect, useState } from 'react'
import SingleBook from '../SingleBook/SingleBook'

export default function Book() {
    const [allBooks, setAllBooks] = useState([])

    useEffect(()=>{
        fetch("booksData.json")
        .then(res => res.json())
        .then(data => {
            console.log(data)
            setAllBooks(data)
        })
    }, [])
  return (
    <div>
        <h1 className='font-bold text-3xl text-center'>Books: {allBooks.length} </h1>

        <div className='grid grid-cols-3 gap-4 mt-10'>
            {
                allBooks.map(book => <SingleBook key={book.id} book={book} />)
            }
        </div>
    </div>
  )
}
