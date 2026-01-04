import { Badge } from "@/components/ui/badge"
const LatestJobCards = ({job}) => {
  return (
      <div className="p-5 rounded-md shadow-md bg-white border border-gray-100 cursor-pointer transition-all transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:bg-gray-50">
          <div >
              <h1 className="font-medium text-lg">{job?.company?.name}</h1>
          <p className="text-sm text-gray-500">India</p>
              
          </div>
          <div>
              <h1 className="font-bold text-lg my-2">{job?.title}</h1>
              <p className="text-sm text-gray-600">{job?.description}</p>
          </div>
          <div className="flex items-center gap-2 mt-4">
              <Badge className={"text-cyan-800 font-bold"} variant="ghost">{job?.position}Positions</Badge>
              <Badge className={"text-red-600 font-bold"} variant="ghost">{job?.jobType}</Badge>
              <Badge className={"text-green-800 font-bold"} variant="ghost">{job?.salary}LPA</Badge>
          </div>
      </div>
      
  )
}

export default LatestJobCards
