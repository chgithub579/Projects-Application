import "./index.css"

const TabItem=(props)=>{
  const {tabdetails,clickTabItem,isActive}=props
  const{tabId,displayText}=tabdetails

  const onClickTabItem=()=>{
    clickTabItem(tabId)
  }
  const activeTabClassName=isActive?"active-tab-classname":" "

  return(
    <li className="list-container">
        <button className={`button ${activeTabClassName}`} onClick={onClickTabItem} >{displayText}</button>
    </li>
  )
}
export default TabItem