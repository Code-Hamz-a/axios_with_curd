import { useEffect, useState } from "react";
import { postData, updatePost } from "../api/PostApi";

export const Form = ({data, setData, updateData, setUpdateData}) =>{

    const [addData, setAddData] = useState({
        title: '',
        body: ''
    });

    let isEmpty = Object.keys(updateData).length === 0;

    const handleInputChange = (e) =>{
        const name = e.target.name;
        const value = e.target.value;

        setAddData((prev) =>{
            return {
                ...prev,
                [name]: value
            }
            
        })
    }


    useEffect(() => {
        updateData && setAddData({
            title: updateData.title || '',
            body: updateData.body || '',
        });
    }, [updateData]);
    
const addPostData = async () =>{
    const res =  await postData(addData);
    console.log(res);
    
    if(res.status === 201){
        alert('Post added successfully');
        setData([...data, res.data]);
        setAddData({ title: '', body: '' }); // Reset form fields
    } else {
        alert('Failed to add post');
    }
}

//updatePostData
const updatePostData = async () =>{
try {
    const res =  await updatePost(updateData.id, addData);
    console.log(res);

    setData((prev) =>{
        return prev.map((curElem) => {
            if(curElem.id === updateData.id){
                return {...curElem, ...addData};
            }
            return curElem;
        });
    });
    setAddData({ title: '', body: '' }); // Reset form fields
setUpdateData({}); // Optionally clea
} catch (error) {
    console.error('Error updating post:', error);}

    
}

    // submission
    const handleFormSubmit = (e) =>{
        e.preventDefault();
        const action = e.nativeEvent.submitter.value;
        if(action === "Add"){
            addPostData();
        } else if(action === "Edit"){
            updatePostData();
        }
    }

    return (
       <form onSubmit={handleFormSubmit}
        className="section-form">
        <div>
            <label htmlFor="title"></label>
            <input type="text" id="title" name="title" placeholder="Add Title" autoComplete="off" value={addData.title} onChange={handleInputChange} />
        </div>
        <div>
            <label htmlFor="body"></label>
            <input type="text" autoComplete="off" placeholder="Add Body" id="body" name="body" value={addData.body} onChange={handleInputChange} />
             
        </div>
        <button type="submit" value={isEmpty? "Add" : "Edit"}>{isEmpty? "Add" : "Edit"}</button>
       </form>
    );
}