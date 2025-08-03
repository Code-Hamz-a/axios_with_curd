import axios from 'axios';





 const api = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com',
 })


//  get methods
export const getPost = async () =>{
    return await api.get('/posts');
}

//  Delete methods
export  const deletePost = async (id) =>{
    return await  api.delete(`/posts/${id}`);
}
//  Post methods
export const postData = async (post) =>{
    return await api.post('/posts', post);
}

//  Update methods
export const updatePost = async (id, post) =>{
    return await api.put(`/posts/${id}`, post);
}