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
     * @return {boolean}
     */
    canAttendMeetings(intervals) {
        console.log(intervals)
        intervals.sort((a,b)=>a.start-b.start)
        if(intervals.length==0 || intervals.length==1) return true

        for(let i=1;i<intervals.length;i++){
            if(intervals[i].start<intervals[i-1].end) return false
        }
        return true
    }
}
