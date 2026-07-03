import BookCard from '@/Components/BookCard';
import React from 'react';

const BooksPage = async () => {
    const res = await fetch ('http://localhost:5000/books', {next: {revalidate: 9 }});
    const books = await res.json();
    return (
        <div className='' >
            <h2> Books : {books.length} </h2>
            <div className='grid grid-cols-3 gap-6 mt-4'>
                {
                    books.map( book => <BookCard key={book.id} book= {book} />)
                }
            </div>
        </div>
    );
};

export default BooksPage;