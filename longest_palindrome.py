

def longest_palindrome(s:str):
    def expand_palindrome(left:int,right:int):
        while left>=0 and right<len(s) and s[left]==s[right]:
            left-=1
            right+=1
        return s[left+1:right]
    res=""

    for i in range(1,len(s)): # looping over every character in the string
        p1=expand_palindrome(i,i) #expanding from each character assuming it tobe the center of the palindrome
        p2=expand_palindrome(i,i+1) # for even palindrome

        res=max(res,p1,p2,key=len)
    return res