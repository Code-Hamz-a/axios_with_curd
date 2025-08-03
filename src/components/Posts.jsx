import { useEffect, useState } from 'react'
import { deletePost, getPost } from '../api/PostApi';
import { Form } from './Form';



export const Posts = () => {
    const [data, setData] = useState([]);
    const [updateData, setUpdateData] = useState({});





    const getPostData = async () => {
        const res = await getPost();
        // console.log(res.data);
        setData(res.data);
    }

    useEffect(() => {
        getPostData();
    }, []);


    // Function to handle delete post
    const handleDeletePost = async (id) => {
        try {
            const res = await deletePost(id);
            if (res.status === 200) {
                // Filter out the deleted post from the state
                setData(data.filter(post => post.id !== id));
                console.log(`Post with id ${id} deleted successfully.`);
            }
        } catch (error) {
            console.log(`Error deleting post with id ${id}:`, error);

        }
    }

    // Function to handle update post
    const handleUpdatePost = (curElem) => setUpdateData(curElem);


    return (
        <>
        <section>
            <Form data={data} setData={setData} updateData={updateData} setUpdateData={setUpdateData} />
        </section>
            <section className='section-post'>
                <ol>
                    {
                        data.map((curElem) => {
                            const { id, title, body } = curElem;
                            return (
                                <li key={id}>
                                    <h2>Title: {title}</h2>
                                    <p>Body: {body}</p>
                                    <button onClick={() => {
                                            handleUpdatePost(curElem)
                                        }}>Edit</button>
                                    <button className='btn-delete'
                                        onClick={() => {
                                            handleDeletePost(id)
                                        }}
                                    >Delete</button>
                                </li>
                            )
                        })
                    }
                </ol>
            </section>
        </>
    )
}