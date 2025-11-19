import React from "react";
import { useState, useEffect, useRef } from 'react';
// import { saveParChange, newA } from '../Js/modus_utill';
// import { handleFields, btnHandler, addMERow, deleteMERow, checkAll, frameinWin, insertData } from "../Js/scrnRunUtil.js";
// import { customFieldHandler, Query1, getRef } from '../Js/NEWPROB_custom';
// import lovsearchImage from '../ChildComponents/Img/lov_search.png';
// import TabManager from '../TabContext';
import './Vmgr2.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faCalendarDays, faStarOfLife, faPlus } from '@fortawesome/free-solid-svg-icons';



const NewProblemComponent = ({ tabId }) => {

    const [btnState, setbtnState] = useState('Add');
    const [key, setKey] = useState(0);
    const [refresh, setRefresh] = useState(false);
    const [screenJson, setScreenJson] = useState(null);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const fileInputRef = useRef(null);

    const backendUrl = process.env.REACT_APP_BACKEND_URL;

    //closing the screen
    const handleClose = () => {
        // TabManager.closeTab("Test");
    };

    function handleSaveBtn(event) {
        // btnHandler(event, "", tabId);
        // newA(btnState, tabId, screenJson);
    };

    const handleCancelBtn = () => {
        console.log("Calling cancel button!!!!");
        setRefresh(prev => !prev);
        setKey(prevKey => prevKey + 1);
    };

    useEffect(() => {

    }, [key, refresh]);


    //Loading Json from backend
    useEffect(() => {
        try {
            fetch(`${backendUrl}/api/getScreenJson/NEWPROB`)
                .then(response => response.json())
                .then(json => {
                    console.log("NEWPROB Loaded JSON:", json);
                    setScreenJson(json);
                });
        } catch (error) {
            console.error("Error fetching menu data:", error);
        }
    }, []);


    const handleFileRemove = (fileToRemove) => {
        try {
            const updatedFiles = selectedFiles.filter((file) => file !== fileToRemove);
            setSelectedFiles(updatedFiles);
            //   setAlertPopUp(null);

        } catch (error) {
            console.error('Error removing file:', error.message);
        }
    };

    const handleImageClick = () => {
        try {
            if (fileInputRef.current) {
                fileInputRef.current.click();
            } else {
                console.error('File input ref is not available');
            }
        } catch (error) {
            console.error('Error triggering file input:', error.message);
        }
    };



    const handleFileChange = (event) => {
        try {
            const newFiles = Array.from(event.target.files);
            if (newFiles.length === 0) {
                console.warn('No files selected');
                return;
            }

            // Limit it to 5 files
            const updatedFiles = [...selectedFiles, ...newFiles].slice(0, 5);
            if (newFiles.length + selectedFiles.length > 5) {
                console.warn('File limit exceeded; only 5 files allowed');
                // alert('File limit exceeded; only 5 files allowed');

                // const alertDiv = <div id="alertDivPopUp">
                //   <FontAwesomeIcon icon={faFile} style={{ color: 'red' }} size="sm" id="fileIcon" />
                //   <FontAwesomeIcon icon={faFile} style={{ color: 'white' }} size="lg" id="fileIcon" />
                //   Max limit exceeded
                //   <FontAwesomeIcon icon={faTriangleExclamation} style={{ color: 'red' }} id="greenTickIcon" />
                //   <button id="removeTrashButton" onClick={handleAlertDel}>
                //     <FontAwesomeIcon icon={faTrashCan} style={{ color: 'gray' }} size="sm" />
                //   </button>
                // </div>
                // setAlertPopUp(alertDiv);

            }
            setSelectedFiles(updatedFiles);


        } catch (error) {
            console.error('Error handling file change:', error.message);
        }
    };
    return (
        <div key={key}>
            <div className="DIVheader">
                <div className="DIVscreenminmax">
                    <div className="DIVscreenName">
                        <span>New Problem</span>
                        <input id="FUNCTION_ID" type="hidden" value="NEWPROB" />
                        <iframe id="popupFrame" style={{ display: 'none' }}></iframe>
                        <input id="scrnSize" type="hidden" value="sm" />
                    </div>
                </div>
            </div>
            {/* <div className="DIVbutton">

                <div>
                    <button className="ActionButton"
                        type="button"
                        id="btnAdd" 
                        // onClick={(event) => { handleFields('E', 'NEWPROB', 'Add', screenJson); btnHandler(event, '', tabId); saveParChange('Add'); customFieldHandler('Add'); }}
                        >Add</button>
                </div>

                <div>
                    <button className="ActionButton"
                        type="button"
                        id="btnAmend" 
                        // onClick={(event) => { handleFields('E', 'NEWPROB', 'Amend', screenJson); btnHandler(event, '', tabId); saveParChange('Amend'); customFieldHandler('Amend'); }}
                        >Amend</button>
                </div>

                <div>
                    <button className="ActionButton"
                        type="button"
                        id="btnDelete" 
                        // onClick={(event) => { newA('Delete', tabId, screenJson); btnHandler(event, '', tabId); }}
                        >Delete</button>
                </div>

                <div>
                    <button className="ActionButton"
                        type="button"
                        id="btnQuery" 
                        // onClick={(event) => { handleFields('D', 'NEWPROB', 'Query', screenJson); btnHandler(event, '', tabId); Query1(); }}
                        >Query</button>
                </div>

                <div>
                    <button className="ActionButton" style={{display : 'none'}}
                        type="button"
                        id="btnExecute" 
                        // onClick={(event) => { newA('Query', tabId, screenJson); btnHandler(event, '', tabId); customFieldHandler('Query'); }}
                        >Execute</button>
                </div>

                <div>
                    <button className="ActionButton" style={{display : 'none'}}
                        type="button"
                        id="btnClose"
                        //  onClick={(event) => { newA('Close', tabId, screenJson); btnHandler(event, '', tabId); }}
                         >Close</button>
                </div>

                <div>
                    <button className="ActionButton" style={{display : 'none'}}
                        type="button"
                        id="btnReopen" 
                        // onClick={(event) => { newA('Reopen', tabId, screenJson); btnHandler(event, '', tabId); }}
                        >Reopen</button>
                </div>

                <div>
                    <button className="ActionButton" style={{display : 'none'}}
                        type="button"
                        id="btnSave" 
                        // onClick={handleSaveBtn}
                         >Save</button>
                </div>

                <div>
                    <button className="ActionButton"
                        type="button"
                        id="btnApprove" 
                        // onClick={(event) => { newA('Approve', tabId, screenJson); btnHandler(event, '', tabId); }}
                        >Approve</button>
                </div>
            </div> */}
            <div className="outer_divs">

                <div>
                    <fieldset className="formFieldset">
                        <legend>Details</legend>
                        <div className="sectClass" id="SEC1" name="SEC1" >
                            <div className="partSEClass" id="SEC1_PART1" >
                                <div id="SEC1_PART1_FGP1" block="BLK_NEW_PROBLEM">
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="REPORTED_BY" className="LBLStd" >Reported By</label>
                                        <select id="REPORTED_BY" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="REPORTED_BY" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Banking project" value="Banking project">Banking project</option>
                                            <option name="Ecommerce projects" value="Ecommerce projects">Ecommerce projects</option>
                                            <option name="Gamning Proects" value="Gamning Proects">Gamning Proects</option>
                                            <option name="project-requester" value="project-requester">project-requester</option>
                                        </select>
                                        <div className="icons" id="divUserIconPro">
                                            <FontAwesomeIcon icon={faUser} style={{ color: "#b0b0b0", }} id="userIconPro" />
                                        </div>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_IMPACT" className="LBLStd" >Problem Impact</label>
                                        <select id="PROBLEM_IMPACT" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_IMPACT" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Banking project" value="Banking project">Banking project</option>
                                            <option name="Ecommerce projects" value="Ecommerce projects">Ecommerce projects</option>
                                            <option name="Gamning Proects" value="Gamning Proects">Gamning Proects</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_URGENCY" className="LBLStd" >Problem Urgency</label>
                                        <select id="PROBLEM_URGENCY" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_URGENCY" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="high" value="high">high</option>
                                            <option name="low" value="low">low</option>
                                            <option name="medium" value="medium">medium</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_PRIORITY" className="LBLStd" >Problem Priority</label>
                                        <select id="PROBLEM_PRIORITY" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_PRIORITY" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="default" value="default">default</option>
                                            <option name="high" value="high">high</option>
                                            <option name="low" value="low">low</option>
                                            <option name="medium" value="medium">medium</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_SITE" className="LBLStd" >Site</label>
                                        <select id="PROBLEM_SITE" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_SITE" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="off site" value="off site">off site</option>
                                            <option name="office" value="office">office</option>
                                            <option name="on site" value="on site">on site</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="select_template" className="LBLStd" >Select Template</label>
                                        <select id="select_template" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="select_template" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="CU" value="CU">Customization</option>
                                            <option name="DE" value="DE">Development</option>
                                            <option name="Funcationality-managment" value="Funcationality-managment">Funcationality-managment</option>
                                            <option name="GENRAL-PROBLEM-TEMPLATE" value="GENRAL-PROBLEM-TEMPLATE">GENRAL-PROBLEM-TEMPLATE</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="partSEClass" id="SEC1_PART2" >
                                <div id="SEC1_PART2_FGP2" block="BLK_NEW_PROBLEM">
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_GROUP" className="LBLStd" >Group</label>
                                        <select id="PROBLEM_GROUP" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_GROUP" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Banking" value="Banking">Banking</option>
                                            <option name="Ecommerce" value="Ecommerce">Ecommerce</option>
                                            <option name="Gamning" value="Gamning">Gamning</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_TECHNICIAN" className="LBLStd" >Technician</label>
                                        <select id="PROBLEM_TECHNICIAN" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_TECHNICIAN" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="developer" value="developer">developer</option>
                                            <option name="funcationality" value="funcationality">funcationality</option>
                                            <option name="tester" value="tester">tester</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_STATUS" className="LBLStd" >Status</label>
                                        <select id="PROBLEM_STATUS" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_STATUS" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="completed" value="completed">completed</option>
                                            <option name="on goining" value="on goining">on goining</option>
                                            <option name="takes time" value="takes time">takes time</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </fieldset>
                </div>

                <div>
                    <fieldset className="formFieldset">
                        <legend>CSI Section</legend>
                        <div className="sectClass" id="SEC2" name="SEC2" >
                            <div className="partSEClass" id="SEC2_PART1" >
                                <div id="SEC2_PART1_FGP3" block="BLK_NEW_PROBLEM">
                                    <div className="DIVTXTmand">
                                        <label htmlFor="PROBLEM_CSI" className="LBLMan" >CSI Section</label>
                                        <input id="PROBLEM_CSI" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_CSI" mandatory="Y" modifiable="N" key_field="N" autoComplete="off" />
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_CATEGORY" className="LBLStd" >Category</label>
                                        <select id="PROBLEM_CATEGORY" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_CATEGORY" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Banking" value="Banking">Banking</option>
                                            <option name="Ecommerce" value="Ecommerce">Ecommerce</option>
                                            <option name="Gamning" value="Gamning">Gamning</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_ITEM" className="LBLStd" >Item</label>
                                        <select id="PROBLEM_ITEM" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_ITEM" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Banking" value="Banking">Banking</option>
                                            <option name="Ecommerce" value="Ecommerce">Ecommerce</option>
                                            <option name="Gamning" value="Gamning">Gamning</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="partSEClass" id="SEC2_PART2" >
                                <div id="SEC2_PART2_FGP4" block="BLK_NEW_PROBLEM">
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_SUB_CATEGORY" className="LBLStd" >Sub Category</label>
                                        <select id="PROBLEM_SUB_CATEGORY" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_SUB_CATEGORY" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Banking" value="Banking">Banking</option>
                                            <option name="Ecommerce" value="Ecommerce">Ecommerce</option>
                                            <option name="Gamning" value="Gamning">Gamning</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </fieldset>
                </div>

                <div>
                    <fieldset className="formFieldset">
                        <div className="sectClass" id="SEC3" name="SEC3" >
                            <div className="partSEClass" id="SEC3_PART1" >
                                <div id="SEC3_PART1_FGP5" block="BLK_NEW_PROBLEM">
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_DUE_BY_DATE" className="LBLStd" >Due by Date</label>
                                        <select id="PROBLEM_DUE_BY_DATE" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_DUE_BY_DATE" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="DD Month YYYY" value="DD Month YYYY">DD Month YYYY</option>
                                            <option name="DD-MM-YY" value="DD-MM-YY">DD-MM-YY</option>
                                            <option name="DD-MM-YYYY" value="DD-MM-YYYY">DD-MM-YYYY</option>
                                            <option name="DD-MON-YYYY" value="DD-MON-YYYY">DD-MON-YYYY</option>
                                            <option name="DD-Month-YYYY" value="DD-Month-YYYY">DD-Month-YYYY</option>
                                            <option name="DD.MM.YY" value="DD.MM.YY">DD.MM.YY</option>
                                            <option name="DD.MM.YYYY" value="DD.MM.YYYY">DD.MM.YYYY</option>
                                            <option name="DD.MON.YYYY" value="DD.MON.YYYY">DD.MON.YYYY</option>
                                            <option name="DD.Month.YYYY" value="DD.Month.YYYY">DD.Month.YYYY</option>
                                            <option name="DD/MM/YY" value="DD/MM/YY">DD/MM/YY</option>
                                            <option name="DD/MM/YYYY" value="DD/MM/YYYY">DD/MM/YYYY</option>
                                            <option name="MM-DD-YYYY" value="MM-DD-YYYY">MM-DD-YYYY</option>
                                            <option name="MM.DD.YY" value="MM.DD.YY">MM.DD.YY</option>
                                            <option name="MM.DD.YYYY" value="MM.DD.YYYY">MM.DD.YYYY</option>
                                            <option name="MM/DD/YY" value="MM/DD/YY">MM/DD/YY</option>
                                            <option name="YYYY-MM-DD" value="YYYY-MM-DD">YYYY-MM-DD</option>
                                            <option name="YYYY.MM.DD" value="YYYY.MM.DD">YYYY.MM.DD</option>
                                        </select>
                                        <div className="icons" id="divCalenderIconPro">
                                            <FontAwesomeIcon icon={faCalendarDays} id="calenderIconPro" style={{ color: "#b0b0b0", }} />
                                        </div>
                                    </div>
                                    <div className="DIVTXTmand">
                                        <label htmlFor="PROBLEM_SERVICES_AFFECTED" className="LBLMan" >Services affected</label>
                                        <input id="PROBLEM_SERVICES_AFFECTED" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_SERVICES_AFFECTED" mandatory="Y" modifiable="N" key_field="N" autoComplete="off" />
                                    </div>
                                    <div className="DIVTXTmand" id="assetsIn">
                                        <label htmlFor="PROBLEM_ASSETS_INVOLED" className="LBLMan" >Assets Involed</label>
                                        <input id="PROBLEM_ASSETS_INVOLED" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_ASSETS_INVOLED" mandatory="Y" modifiable="N" key_field="Y" autoComplete="off" />
                                        {/* <img 
                            // src={lovsearchImage} 
                            className="keylov" alt="lovImage" 
                            // onClick={() => { frameinWin('LOV_MODUSER', 'NEWPROB', 'List of Values Assets Involed', '~'); insertData('PROBLEM_CLS_INVOLED~PROBLEM_ASSETS_INVOLED') }}
                             /> */}
                                        <div className="icons" id="divPlusIconAssests">
                                            <FontAwesomeIcon icon={faPlus} id="plusIconAssets" style={{ color: "#b0b0b0", }} />
                                        </div>
                                    </div>
                                    <div className="DIVTXTmand" id="cls">
                                        <label htmlFor="PROBLEM_CLS_INVOLED" className="LBLMan" >Cls Involved</label>
                                        <input id="PROBLEM_CLS_INVOLED" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_CLS_INVOLED" mandatory="Y" modifiable="N" key_field="Y" autoComplete="off" />
                                        {/* <img 
                            // src={lovsearchImage} 
                            className="keylov" alt="lovImage" 
                            // onClick={() => { frameinWin('LOV_MODUSER', 'NEWPROB', 'List of Values Cls Involved', '~'); insertData('PROBLEM_TITTLE~PROBLEM_CLS_INVOLED') }}
                             /> */}
                                        <div className="icons" id="divPlusIconCls">
                                            <FontAwesomeIcon icon={faPlus} id="plusIconCls" style={{ color: "#b0b0b0", }} />
                                        </div>
                                    </div>
                                    <div className="DIVTXTmand">
                                        <label htmlFor="PROBLEM_TITTLE" className="LBLMan" >Tittle *</label>
                                        <input id="PROBLEM_TITTLE" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_TITTLE" mandatory="Y" modifiable="N" key_field="Y" autoComplete="off" />
                                        {/* <img 
                            // src={lovsearchImage} 
                            className="keylov" alt="lovImage"
                            //  onClick={() => { frameinWin('LOV_MODUSER', 'NEWPROB', 'List of Values Tittle', '~'); insertData('PROBLEM_TITTLE~PROBLEM_ASSETS_INVOLED') }}
                              /> */}

                                    </div>
                                    <div className="DIVTXTmand">
                                        <label htmlFor="PROBLEM_DESCRIPTION" className="LBLMan" >Description</label>
                                        {/* <input id="PROBLEM_DESCRIPTION" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_DESCRIPTION" mandatory="Y" modifiable="N" key_field="N" autoComplete="off" /> */}
                                        <textarea name="descTextArea" id="descTextAreaPro" className="TXTmand" autoComplete="off" ></textarea>

                                    </div>

                                    <div>
                                        <fieldset className="formFieldset" id="attachfield">
                                            <div className="DIVfile-input" id="proAttach">
                                                <label htmlFor="PROBLEM_ATTACHMENTS" className="LBLStd" >Attachements</label>
                                                <div className="displayFiles">  {selectedFiles.map((file, index) => (
                                                    <li key={index} id="li_id_side"><span>{file.name}</span>
                                                        <button id="removeTrashButton_side" onClick={() => handleFileRemove(file)}>
                                                            ✕
                                                        </button>
                                                    </li>
                                                ))} </div>
                                                <input id="PROBLEM_ATTACHMENTS" style={{ display: 'none' }}
                                                    onChange={handleFileChange} type="file" className="file-input" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_ATTACHMENTS" mandatory="Y" modifiable="N" key_field="N" autoComplete="off" accept="undefined" multiple ref={fileInputRef} />
                                                <div id="dragAndDropPro" onClick={handleImageClick}> <p id="contentDragPro">Drag And Drop Here</p></div>
                                            </div>
                                        </fieldset>
                                    </div>
                                    <div className="DIVBTNmand">
                                        <button id="SAVE_BUTTON_Pro" type="button" className="BTNmand" name="SAVE_BUTTON" onClick={() => { "undefined" }} style={{ margin: '5px' }}>Save</button>
                                    </div>
                                    <div className="DIVBTNmand">
                                        <button id="user_cancel_pro" type="button" className="BTNmand" name="user_cancel" onClick={() => { "undefined" }} style={{ margin: '5px' }}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                            <div className="partSEClass" id="SEC3_PART2" >
                                <div id="SEC3_PART2_FGP6" block="BLK_NEW_PROBLEM">
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="PROBLEM_CLOSED_DATE" className="LBLStd" >Closed Date</label>
                                        <select id="PROBLEM_CLOSED_DATE" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="PROBLEM_CLOSED_DATE" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="DD Month YYYY" value="DD Month YYYY">DD Month YYYY</option>
                                            <option name="DD-MM-YY" value="DD-MM-YY">DD-MM-YY</option>
                                            <option name="DD-MM-YYYY" value="DD-MM-YYYY">DD-MM-YYYY</option>
                                            <option name="DD-MON-YYYY" value="DD-MON-YYYY">DD-MON-YYYY</option>
                                            <option name="DD-Month-YYYY" value="DD-Month-YYYY">DD-Month-YYYY</option>
                                            <option name="DD.MM.YY" value="DD.MM.YY">DD.MM.YY</option>
                                            <option name="DD.MM.YYYY" value="DD.MM.YYYY">DD.MM.YYYY</option>
                                            <option name="DD.MON.YYYY" value="DD.MON.YYYY">DD.MON.YYYY</option>
                                            <option name="DD.Month.YYYY" value="DD.Month.YYYY">DD.Month.YYYY</option>
                                            <option name="DD/MM/YY" value="DD/MM/YY">DD/MM/YY</option>
                                            <option name="DD/MM/YYYY" value="DD/MM/YYYY">DD/MM/YYYY</option>
                                            <option name="MM-DD-YYYY" value="MM-DD-YYYY">MM-DD-YYYY</option>
                                            <option name="MM.DD.YY" value="MM.DD.YY">MM.DD.YY</option>
                                            <option name="MM.DD.YYYY" value="MM.DD.YYYY">MM.DD.YYYY</option>
                                            <option name="MM/DD/YY" value="MM/DD/YY">MM/DD/YY</option>
                                            <option name="YYYY-MM-DD" value="YYYY-MM-DD">YYYY-MM-DD</option>
                                            <option name="YYYY.MM.DD" value="YYYY.MM.DD">YYYY.MM.DD</option>
                                        </select>
                                        <div className="icons" id="divCalenderIconProDate">
                                            <FontAwesomeIcon icon={faCalendarDays} id="calenderIconProDate" style={{ color: "#b0b0b0", }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </fieldset>
                </div>
            </div>
        </div>

    );
};
export default NewProblemComponent