import { useRouter } from "next/navigation";
import { FaHeart, FaEye } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";

const posts = [
  {
    title: "UI UX Designer Needed",
    date: "12-05-2024",
    likes: 12,
    views: 1964,
    image: "/assets/sample.svg",
  },
  {
    title: "UI UX Designer Needed",
    date: "12-05-2024",
    likes: 12,
    views: 1964,
    image: "/assets/sample.svg",
  },
  {
    title: "UI UX Designer Needed",
    date: "12-05-2024",
    likes: 12,
    views: 1964,
    image: "/assets/sample.svg",
  },
];

export default function MyPosts() {
  const router = useRouter()
  return (
    <div className="bg-white rounded-lg shadow border border-gray-200 p-5 w-full  text-black">
      <div className="flex justify-between items-center  mb-4">
        <h2 className="text-lg font-semibold ">My Posts</h2>
      <button
            onClick={() => router.push("/dashboard/all-posts")}
            className="text-blue-400 hover:text-blue-300 text-sm font-semibold flex items-center cursor-pointer"
          >
            View More
            <FiArrowRight className="ml-1" />
          </button>
      </div>
      <div className="space-y-4 h-36 overflow-y-scroll">
        {posts.map((post, index) => (
          <div key={index} className="flex gap-4">
            <img
              src={post.image}
              alt={post.title}
              className="w-16 h-16 rounded-md object-cover"
            />
            <div className="flex-1">
              <h3 className="text-sm font-semibold">{post.title}</h3>
              <p className="text-xs text-gray-500 mb-1">Posted: {post.date}</p>
              <div className="flex items-center gap-4 text-gray-600 text-xs">
                <div className="flex items-center gap-1">
                  <FaHeart className="text-gray-400" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FaEye className="text-gray-400" />
                  <span>{post.views}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
