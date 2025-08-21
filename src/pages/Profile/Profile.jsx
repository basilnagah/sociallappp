import { useQuery } from '@tanstack/react-query'
import { useContext } from 'react'
import { TokenContext } from '../../context/token.context'
import axios from 'axios'
import Loading from '../../components/Loading/Loading'
import Post from '../../components/Post/Post'
import { Helmet } from 'react-helmet'
import ChangePass from '../../components/ChangePass/ChangePass'

export default function Profile() {
  const { userId, token } = useContext(TokenContext)


  function getUserPosts() {
    const options = {
      method: 'GET',
      url: `https://linked-posts.routemisr.com/users/${userId}/posts`,
      headers: {
        token
      }
    }

    return axios.request(options)
  }
  function getUserData() {
    return axios.request({
      method: "GET",
      url: 'https://linked-posts.routemisr.com/users/profile-data',
      headers: {
        token
      }
    })
  }


  const { data, isLoading } = useQuery({
    queryKey: ['user profile', userId],
    queryFn: getUserPosts,
    enabled: !!userId
  })

  const { data: userData } = useQuery({
    queryKey: ['user data', userId],
    queryFn: getUserData,
    enabled: !!userId
  })




  if (isLoading) {
    return <Loading />
  }

  return (
    <>
      {userData &&
        <Helmet>
          <title>profile page | {userData.data.user.name}</title>
        </Helmet>
      }
      <ChangePass/>
      <div className='w-1/2 mx-auto py-7 space-y-4'>
        {data?.data.posts.map((post) => <Post key={post.id} isInHomePage={true} post={post} />)}
      </div>
    </>
  )
}
