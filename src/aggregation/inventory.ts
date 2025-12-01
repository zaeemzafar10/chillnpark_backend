import mongoose , {PipelineStage } from "mongoose";

const inventoryAggregation = (limit : number , page : number,search?:string,fromDate?:string,toDate?:string): PipelineStage[] => {
  if(fromDate && toDate){
    const from = new Date(fromDate);
    const to = new Date(toDate);
    to.setHours(23, 59, 59, 999);

    return [
      {'$match': 
        { 'createdAt': { $gte: new Date(from), $lte: new Date(to) }}
      },{
      '$project': {
        'name': 1, 
        'desc': 1, 
        'qty': 1, 
        'createdAt': 1, 
        'inventoryImage': {
          '$arrayElemAt': [
            '$inventoryImage', 0
          ]
        }
      }
    }, {
      '$sort': {
        'createdAt': -1
      }
    }, {
      '$skip': page
    }, {
      '$limit': limit || 10
    }
  ]
  }else if(search){
    return [
      {'$match': 
        { 'name': { '$regex': search  , '$options': 'i' }}
      },{
      '$project': {
        'name': 1, 
        'desc': 1, 
        'qty': 1, 
        'createdAt': 1, 
        'inventoryImage': {
          '$arrayElemAt': [
            '$inventoryImage', 0
          ]
        }
      }
    }, {
      '$sort': {
        'createdAt': -1
      }
    }, {
      '$skip': page
    }, {
      '$limit': limit || 10
    }
  ]
  }
  else{
    return [
    {
      '$project': {
        'name': 1, 
        'desc': 1, 
        'qty': 1, 
        'createdAt': 1, 
        'inventoryImage': {
          '$arrayElemAt': [
            '$inventoryImage', 0
          ]
        }
      }
    }, {
      '$sort': {
        'createdAt': -1
      }
    }, {
      '$skip': page
    }, {
      '$limit': limit || 10
    }
  ]}
  

}

const inventoryReviewDetailAggregation = (inventoryId: string): PipelineStage[] => {
    return [
  {
    '$match': {
      '_id': new mongoose.Types.ObjectId(inventoryId)
    }
  }, {
    '$lookup': {
      'from': 'reviews', 
      'localField': 'review', 
      'foreignField': '_id', 
      'as': 'review'
    }
  }, {
    '$unwind': {
      'path': '$review', 
      'preserveNullAndEmptyArrays': true
    }
  }, {
    '$lookup': {
      'from': 'users', 
      'localField': 'review.userId', 
      'foreignField': '_id', 
      'as': 'review.userId'
    }
  }, {
    '$unwind': {
      'path': '$review.userId', 
      'preserveNullAndEmptyArrays': true
    }
  }, {
    '$unset': [
      'review.userId.email', 'review.userId.phoneNo', 'review.userId.hashed_password', 'review.userId.role', 'review.userId.status', 'review.userId.createdAt', 'review.userId.updatedAt', 'review.userId.__v', 'review.userId.salt', 'review.updatedAt', 'review.__v', 'review.dueDate'
    ]
  }, {
    '$group': {
      '_id': '$_id', 
      'name': {
        '$first': '$name'
      }, 
      'desc': {
        '$first': '$desc'
      }, 
      'qty': {
        '$first': '$qty'
      }, 
      'inventoryImage': {
        '$first': '$inventoryImage'
      }, 
      'review': {
        '$push': {
          '$cond': [
            { '$ne': ['$review', {}] },
            '$review',
            '$$REMOVE'
          ]
        }
      }
    }
  }
]
}

export {
   inventoryAggregation , inventoryReviewDetailAggregation
}
