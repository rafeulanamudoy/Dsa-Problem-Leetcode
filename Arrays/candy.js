
var candy = function (ratings) {
    
    const childrenReceiveCandies = new Array(ratings.length).fill(1);


    for (let i = 1; i < ratings.length; i++) {
        if (ratings[i] > ratings[i - 1]) {
            childrenReceiveCandies[i] = childrenReceiveCandies[i - 1] + 1;
        }
    }

   
    for (let i = ratings.length - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1]) {
            childrenReceiveCandies[i] = Math.max(
                childrenReceiveCandies[i],
                childrenReceiveCandies[i + 1] + 1
            );
        }
    }

    let totalCandyCount = 0;

    for (let i = 0; i < ratings.length; i++) {
        totalCandyCount =totalCandyCount+ childrenReceiveCandies[i];
    }

    return totalCandyCount;
};

const result = candy([4, 3, 2, 1, 0]);
console.log(result)

