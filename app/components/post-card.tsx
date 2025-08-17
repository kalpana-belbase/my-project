interface PostType{
    id:number
    title:string
    content:string
    image:string

}



const PostCard =({post}: {post: PostType}) => {
    return(
        <div className="border border-white/20 rounded-md pd-5">
          <img src={post.image}
          className="w-full h-[200px] object-cover rounded-em" alt=""/>
          <h2 className="mt-2 line-clamp-3">
            {post.title}
          </h2>
          <p className="mt-2 line-clamp-3">
            {post.content}
          </p>
          <div className="text-right mt-2">
            <a href={`/post/${post.id}`}
                 className="px-7 py-2 text-sm bg-white text-black rounded-em"> view full
              </a>
          </div>
        </div>
    );
}
export default PostCard;