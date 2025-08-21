import { useMutation } from '@tanstack/react-query'
import axios from 'axios'
import React, { useContext, useRef } from 'react'
import { TokenContext } from '../../context/token.context'
import toast from 'react-hot-toast'

export default function ChangePass() {

    const newPass = useRef('')
    const currentPass = useRef('')
    const { token , setToken } = useContext(TokenContext)

    function changePass() {
        return axios.request({
            method: 'PATCH',
            url: 'https://linked-posts.routemisr.com/users/change-password',
            headers: {
                token
            },
            data:{
                password:currentPass.current.value,
                newPassword:newPass.current.value,
            }
        })
    }


   const {mutate} =  useMutation({
        mutationFn: changePass,
        onSuccess:(res)=>{
            console.log(res);
            toast.success('password chaanged successfully')
            setToken(res.data.token)
            
        },
        onError:(err)=>{
            console.log(err);
            toast.error('current password is incorrect')
            
        }
    })


    return (
        <div className='bg-white w-1/2 mx-auto my-10 py-8 rounded-lg px-6'>
            <input ref={currentPass} type="text" className='input' placeholder='current password' />
            <input ref={newPass} type="text" className='input' placeholder='new  password' />

            <button onClick={mutate} className='btn'>Change</button>
        </div>
    )
}
