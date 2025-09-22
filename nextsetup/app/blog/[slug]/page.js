export default function BlogPostPage( {params} ){
    // this params is a special dynamic default prop, that will be added in the nextJS when we use a [] 
    return (
        <main>
            <h1>
                Blog Post
            </h1>
            <p>
                {params.slug}  
                {/* If the URL is http://localhost:3000/blog/post-1
                 (params.slug)  This will output the parameter post-1  */}
            </p>
        </main>
    )
}