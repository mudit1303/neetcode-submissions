/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @return {number}
     */
    minMeetingRooms(intervals) {
        const start = intervals.map(i=>i.start).sort((a,b)=>a-b)
        const end = intervals.map(i=>i.end).sort((a,b)=>a-b)
        let count=0,s=0,e=0,maxCount=0
        while(s<intervals.length){
            if(start[s]<end[e]){
                s++
                count++
            } else {
                e++
                count--
            }
            maxCount = Math.max(maxCount,count)
        }
        return maxCount
    }
}
