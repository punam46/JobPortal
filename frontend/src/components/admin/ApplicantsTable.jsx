import React from 'react'

const shortlistingStatus=["Accepted","Rejected"];
const ApplicantsTable=()=>{
    return(
        <div>
            <Table>
                <TableCaption>A list of your recnt applied user
                </TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>FullName</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Resume</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                    </TableHeader>
                   <TableBody>
          {applicants && applicants.applications?.map((item, index) => (
            <TableRow key={item}>
              <TableCell>{item?.applicant?.fullname}</TableCell>
              <TableCell>{item?.applicant?.email}</TableCell>
              <TableCell>{item?.applicant?.phoneNumber}</TableCell>
        
        <TableCell className="text-blue-600 cursor-pointer"> 
          {
            item.applicant?.profile?.resume &&  <a href={item?.applicant?.profile?.resume}  target="_blank" rel="hdjhs nbdshhjh   dhsjs djshsj">{item?.applicant?.profile?.resume}</a>
          }
          </TableCell>
        <TableCell>{item?.applicant.createdAt.split("T")[0]}</TableCell>
             

              <TableCell className="float-right cursor-pointer">
                <Popover>
                  <PopoverTrigger>
                    <MoreHorizontal />
                  </PopoverTrigger>
                  <PopoverContent className="w-32">
                    {shortlistingStatus.map((status, idx) => (
                      <div key={idx} className="flex w-fit items-center">
                        <span>{status}</span>
                      </div>
                    ))}
                  </PopoverContent>
                </Popover>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
                
            </Table>
        </div>
)
}


export default ApplicantsTable