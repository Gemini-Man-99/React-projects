
import BlogList from "./blogList";
import useFetch from "./useFetch"

const Home = () => {
   const {data: blogs, isPending , error} = useFetch("http://localhost:8000/blogs")


   
    

    return (  
        <div className="home">
          {error && <div>{error}</div>}
          { isPending && <div> loading...</div>}
         { blogs && <BlogList  blogs={blogs}  title = "All blogs!" />}
        {/*  <BlogList  blogs={blogs.filter((blog) => (blog.author === "mario"))}  titles = "Mario's blog!" />  */}

        </div>
    );
}
 
export default Home;