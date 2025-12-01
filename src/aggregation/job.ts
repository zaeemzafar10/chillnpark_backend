import mongoose , {PipelineStage } from "mongoose";

const jobswithStatusAggregation = (employeeId? : string , status? : string , limit? : number , skip? : number): PipelineStage[] => {
    return [
      {
        '$match': {
          // 'employees': new mongoose.Types.ObjectId(employeeId), 
          'status': status
        }
      }, 
      {
        '$project': {
            'jobImage': { $arrayElemAt: ['$jobImage', 0] }, 
          'title': 1, 
          'status': 1, 
          'createdAt': 1
        }
      },
      {
        '$sort': {
          'createdAt': -1
        }
      },
      {
        '$skip': skip || 0
      },
      {
        '$limit': limit || 10
      },
       
    ]

}

const jobswithoutStatusAggregation = (employeeId? : string , limit? : number , skip? : number): PipelineStage[] => {
    return [
      // {
      //   '$match': {
      //     'employees': new mongoose.Types.ObjectId(employeeId),
      //   }
      // },
       {
        '$project': {
           'jobImage': { $arrayElemAt: ['$jobImage', 0] }, 
          'title': 1, 
          'status': 1, 
          'createdAt': 1
        }
      },  {
        '$sort': {
          'createdAt': -1
        }
      },
      {
        '$skip': skip   || 0
      },
      {
        '$limit': limit || 10
      },
    ]

}


const jobDetailsAggregation = (id : string): PipelineStage[] => {
return [
  {
    '$match': {
       '_id': new mongoose.Types.ObjectId(id)
    }
  }, {
    '$unwind': {
      'path': '$checklist', 
      'preserveNullAndEmptyArrays': true
    }
  }, {
    '$lookup': {
      'from': 'users', 
      'localField': 'employees', 
      'foreignField': '_id', 
      'as': 'employees'
    }
  }, {
    '$lookup': {
      'from': 'reviews', 
      'localField': 'checklist.review', 
      'foreignField': '_id', 
      'as': 'checklist.review'
    }
  }, {
    '$unwind': {
      'path': '$checklist.review', 
      'preserveNullAndEmptyArrays': true
    }
  }, {
    '$group': {
      '_id': '$_id', 
      'employees': {
        '$first': '$employees'
      }, 
      'name': {
        '$first': '$name'
      }, 
      'address': {
        '$first': '$address'
      }, 
      'email': {
        '$first': '$email'
      }, 
      'phoneNo': {
        '$first': '$phoneNo'
      }, 
      'jobImage': {
        '$first': '$jobImage'
      }, 
      'dueDate': {
        '$first': '$dueDate'
      }, 
      'title': {
        '$first': '$title'
      }, 
      'desc': {
        '$first': '$desc'
      }, 
      'status': {
        '$first': '$status'
      }, 
      'createdAt': {
        '$first': '$createdAt'
      }, 
      'updatedAt': {
        '$first': '$updatedAt'
      }, 
      'checklist': {
        '$push': {
          'title': '$checklist.title', 
          'description': '$checklist.description', 
          'qty': '$checklist.qty', 
          'completed': '$checklist.completed', 
          '_id': '$checklist._id', 
          'review': '$checklist.review'
        }
      }, 
      'emp_checklist': {
        '$first': '$emp_checklist'
      }
    }
  }, {
    '$unwind': {
      'path': '$emp_checklist', 
      'preserveNullAndEmptyArrays': true
    }
  }, {
    '$lookup': {
      'from': 'reviews', 
      'localField': 'emp_checklist.review', 
      'foreignField': '_id', 
      'as': 'emp_checklist.review'
    }
  }, {
    '$unwind': {
      'path': '$emp_checklist.review', 
      'preserveNullAndEmptyArrays': true
    }
  }, {
    '$group': {
      '_id': '$_id', 
      'employees': {
        '$first': '$employees'
      }, 
      'name': {
        '$first': '$name'
      }, 
      'address': {
        '$first': '$address'
      }, 
      'email': {
        '$first': '$email'
      }, 
      'phoneNo': {
        '$first': '$phoneNo'
      }, 
      'jobImage': {
        '$first': '$jobImage'
      }, 
      'dueDate': {
        '$first': '$dueDate'
      }, 
      'title': {
        '$first': '$title'
      }, 
      'desc': {
        '$first': '$desc'
      }, 
      'status': {
        '$first': '$status'
      }, 
      'createdAt': {
        '$first': '$createdAt'
      }, 
      'updatedAt': {
        '$first': '$updatedAt'
      }, 
      'checklist': {
        '$first': '$checklist'
      }, 
      'emp_checklist': {
        '$push': {
          '$cond': [
            {
              '$ne': [
                '$emp_checklist', {}
              ]
            }, {
              'title': '$emp_checklist.title', 
                'description': '$emp_checklist.description', 
                'qty': '$emp_checklist.qty', 
              'completed': '$emp_checklist.completed', 
              '_id': '$emp_checklist._id', 
              'review': '$emp_checklist.review'
            }, '$$REMOVE'
          ]
        }
      }
    }
  }, {
    '$unset': [
      'employees.email', 'employees.phoneNo', 'employees.hashed_password', 'employees.salt', 'employees.role', 'employees.status', 'employees.createdAt', 'employees.updatedAt', 'employees.__v'
    ]
  }
]
}

export {
    jobswithStatusAggregation , jobDetailsAggregation , jobswithoutStatusAggregation
}
