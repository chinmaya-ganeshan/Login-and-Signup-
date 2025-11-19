import React from "react";
import { useState, useEffect, useRef } from 'react';
// import { saveParChange, newA } from '../Js/modus_utill.js';
// import { handleFields, btnHandler, addMERow, deleteMERow, checkAll, frameinWin, insertData } from "../Js/scrnRunUtil.js";
// import { customFieldHandler, Query1, getRef } from '../Js/NEWINCIDENT_custom.js';
// import lovsearchImage from '../ChildComponents/Img/search-icon.png';
// import TabManager from '../TabContext.jsx';
import './Vmgr2.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faPlus } from '@fortawesome/free-solid-svg-icons';



const NewIncidentComponent = ({ tabId }) => {

    const [btnState, setbtnState] = useState('Add');
    const [key, setKey] = useState(0);
    const [refresh, setRefresh] = useState(false);
    const [screenJson, setScreenJson] = useState(null);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const fileInputRef = useRef(null);

    const backendUrl = process.env.REACT_APP_BACKEND_URL;

    //closing the screen
    const handleClose = () => {
        //  TabManager.closeTab("Test");
    };

    function handleSaveBtn(event) {
        //  btnHandler(event, "", tabId);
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
            fetch(`${backendUrl}/api/getScreenJson/NEWINCIDENT`)
                .then(response => response.json())
                .then(json => {
                    console.log("NEWINCIDENT Loaded JSON:", json);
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
                        <span>New Incident</span>
                        <input id="FUNCTION_ID" type="hidden" value="NEWINCIDENT" />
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
                        // onClick={(event) => { handleFields('E', 'NEWINCIDENT', 'Add', screenJson); btnHandler(event, '', tabId); saveParChange('Add'); customFieldHandler('Add'); }}
                        >Add</button>
                </div>

                <div>
                    <button className="ActionButton"
                        type="button"
                        id="btnAmend" 
                        // onClick={(event) => { handleFields('E', 'NEWINCIDENT', 'Amend', screenJson); btnHandler(event, '', tabId); saveParChange('Amend'); customFieldHandler('Amend'); }}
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
                        // onClick={(event) => { handleFields('D', 'NEWINCIDENT', 'Query', screenJson); btnHandler(event, '', tabId); Query1(); }}
                        >Query</button>
                </div>

                <div>
                    <button className="ActionButton" style={{ display: 'none' }}
                        type="button"
                        id="btnExecute" 
                        // onClick={(event) => { newA('Query', tabId, screenJson); btnHandler(event, '', tabId); customFieldHandler('Query'); }}
                        >Execute</button>
                </div>

                <div>
                    <button className="ActionButton" style={{ display: 'none' }}
                        type="button"
                        id="btnClose" 
                        // onClick={(event) => { newA('Close', tabId, screenJson); btnHandler(event, '', tabId); }}
                        >Close</button>
                </div>

                <div>
                    <button className="ActionButton" style={{ display: 'none' }}
                        type="button"
                        id="btnReopen"
                        //  onClick={(event) => { newA('Reopen', tabId, screenJson); btnHandler(event, '', tabId); }}
                         >Reopen</button>
                </div>

                <div>
                    <button className="ActionButton"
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
                        <div className="sectClass" id="SEC1" name="SEC1" >

                            <div className="partSEClass" id="SEC1_PART1" >

                                <div id="SEC1_PART1_FGP1" block="BLK_NEW_INCIDENT">

                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_REQUEST_TYPE" className="LBLStd" >IncidentRequest Type</label>
                                        <select id="INCIDENT_REQUEST_TYPE" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_REQUEST_TYPE" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Banking project" value="Banking project">Banking project</option>
                                            <option name="Ecommerce projects" value="Ecommerce projects">Ecommerce projects</option>
                                            <option name="Gamning Proects" value="Gamning Proects">Gamning Proects</option>
                                            <option name="Select Request Type" value="Select Request Type">Select Request Type</option>
                                            <option name="project-requester" value="project-requester">project-requester</option>
                                        </select>
                                    </div>

                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_STATUS" className="LBLStd" >Incident Status</label>
                                        <select id="INCIDENT_STATUS" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_STATUS" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Closed" value="Closed">Closed</option>
                                            <option name="Open" value="Open">Open</option>
                                        </select>
                                    </div>

                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_MODE" className="LBLStd" >Icident Mode</label>
                                        <select id="INCIDENT_MODE" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_MODE" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Select Mode" value="Select Mode">Select Mode</option>
                                            <option name="high" value="high">high</option>
                                            <option name="low" value="low">low</option>
                                            <option name="medium" value="medium">medium</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_LEVEL" className="LBLStd" >Incident Level</label>
                                        <select id="INCIDENT_LEVEL" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_LEVEL" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="default" value="default">default</option>
                                            <option name="high" value="high">high</option>
                                            <option name="low" value="low">low</option>
                                            <option name="medium" value="medium">medium</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div className="partSEClass" id="SEC1_PART2" >
                                <div id="SEC1_PART2_FGP2" block="BLK_NEW_INCIDENT">
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="select_template" className="LBLStd" >Select Template</label>
                                        <select id="select_template" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="select_template" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Default Request" value="Default Request">Default Request</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_IMPACT" className="LBLStd" >Impact</label>
                                        <select id="INCIDENT_IMPACT" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_IMPACT" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="off site" value="off site">off site</option>
                                            <option name="office" value="office">office</option>
                                            <option name="on site" value="on site">on site</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="IMPACT_DETAILS" className="LBLStd" >Impact Details</label>
                                        <input id="IMPACT_DETAILS" type="text" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="IMPACT_DETAILS" mandatory="N" modifiable="Y" key_field="N" autoComplete="off" />
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_URGENCY" className="LBLStd" >Urgency</label>
                                        <select id="INCIDENT_URGENCY" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_URGENCY" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="High" value="High">High</option>
                                            <option name="Low" value="Low">Low</option>
                                            <option name="Medium" value="Medium">Medium</option>
                                            <option name="Select Urgency" value="Select Urgency">Select Urgency</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_PRIORITY" className="LBLStd" >Priority</label>
                                        <select id="INCIDENT_PRIORITY" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_PRIORITY" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="High" value="High">High</option>
                                            <option name="Low" value="Low">Low</option>
                                            <option name="Medium" value="Medium">Medium</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </fieldset>
                </div>


                <div>
                    <fieldset className="formFieldset">
                        <legend >Requester Details</legend>
                        <div className="sectClass" id="SEC2" name="SEC2" >
                            <div className="partSEClass" id="SEC2_PART1" >
                                <div id="SEC2_PART1_FGP3" block="BLK_NEW_INCIDENT">
                                    <div className="DIVTXTmand">
                                        <label htmlFor="REQUESTER_NAME" className="LBLMan" >Requester Name</label>
                                        <input id="REQUESTER_NAME" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="REQUESTER_NAME" mandatory="Y" modifiable="N" key_field="N" autoComplete="off" />
                                        {/* <img
                                    // src={lovsearchImage} 
                                    className="stdlov" alt="lovImage"
                                // onClick={() => { frameinWin('LOV_MODUSER', 'NEWINCIDENT', 'List of Values Requester Name', '~'); insertData('REQUESTER_NAME~REQUESTER_NAME') }} 
                                /> */}
                                        <div className="icons" id="divUserIcon">
                                            <FontAwesomeIcon icon={faUser} style={{ color: "#b0b0b0", }} id="userIcon" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="partSEClass" id="SEC2_PART2" >
                                <div id="SEC2_PART2_FGP4" block="BLK_NEW_INCIDENT">
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_ASSETS" className="LBLStd" >Assets</label>
                                        <select id="INCIDENT_ASSETS" type="select" className="TXTstdmod_Right" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_ASSETS" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Banking" value="Banking">Banking</option>
                                            <option name="Ecommerce" value="Ecommerce">Ecommerce</option>
                                            <option name="Gamning" value="Gamning">Gamning</option>
                                            <option name="Select Assets" value="Select Assets">Select Assets</option>
                                        </select>
                                        <div className="icons" id="divIconPlus">
                                            <FontAwesomeIcon icon={faPlus} style={{ color: "#b0b0b0", }} id="iconPlus" />
                                        </div>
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
                                <div id="SEC3_PART1_FGP5" block="BLK_NEW_INCIDENT">
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_SITE" className="LBLStd">Site</label>
                                        <select id="INCIDENT_SITE" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_SITE" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Base Site" value="Base Site">Base Site</option>
                                            <option name="On site" value="On site">On site</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_GROUP" className="LBLStd" >Group</label>
                                        <select id="INCIDENT_GROUP" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_GROUP" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Select Group" value="Select Group">Select Group</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTstdmod">
                                        <label htmlFor="INCIDENT_TECHNICIAN" className="LBLStd" >Technician</label>
                                        <select id="INCIDENT_TECHNICIAN" type="select" className="TXTstdmod" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_TECHNICIAN" mandatory="N" modifiable="Y" key_field="N"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Developer" value="Developer">Developer</option>
                                            <option name="Select Technician" value="Select Technician">Select Technician</option>
                                            <option name="Tester" value="Tester">Tester</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTmand">
                                        <label htmlFor="INCIDENT_SUBJECT" className="LBLMan" >Subject</label>
                                        <input id="INCIDENT_SUBJECT" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_SUBJECT" mandatory="Y" modifiable="N" key_field="N" autoComplete="off" />
                                    </div>
                                    <div className="DIVTXTmand">
                                        <label htmlFor="INCIDENT_DESCRIPTION" className="LBLMan" >Description</label>
                                        {/* <input id="INCIDENT_DESCRIPTION" type="text" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_DESCRIPTION" mandatory="Y" modifiable="N" key_field="Y" autoComplete="off" /> */}
                                        <textarea name="descTextArea" id="descTextArea" className="TXTmand" autoComplete="off" ></textarea>
                                    </div>
                                    <div className="DIVTXTmand" id="divEmail">
                                        <label htmlFor="EMAILS_TO_NOTIFY" className="LBLMan" >Emails to Notify</label>
                                        <select id="EMAILS_TO_NOTIFY" type="select" className="TXTmand" maxLength="20" dtype="VARCHAR2"   name="EMAILS_TO_NOTIFY" mandatory="Y" modifiable="N" key_field="Y"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Select Emails to Notify" value="Select Emails to Notify">Select Emails to Notify</option>
                                            <option name="abc123@gmail.com" value="abc123@gmail.com">abc123@gmail.com</option>
                                            <option name="pqr123@gmail.com" value="pqr123@gmail.com">pqr123@gmail.com</option>
                                        </select>
                                    </div>

                                    <div>
                                        <fieldset className="formFieldset">
                                            <div className="DIVfile-input" id="divAttachments">
                                                <label htmlFor="INCIDENT_ATTACHMENTS" className="LBLStd" >Attachements</label>
                                                <div className="displayFiles">  {selectedFiles.map((file, index) => (
                                                    <li key={index} id="li_id_side"><span>{file.name}</span>
                                                        <button id="removeTrashButton_side" onClick={() => handleFileRemove(file)}>
                                                            ✕
                                                        </button>
                                                    </li>
                                                ))} </div>
                                                <input style={{ display: 'none' }}
                                                    onChange={handleFileChange} id="INCIDENT_ATTACHMENTS" type="file" className="file-input" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_ATTACHMENTS" mandatory="Y" modifiable="N" key_field="Y" autoComplete="off" accept="undefined" multiple ref={fileInputRef} />
                                                <div id="dragAndDrop" onClick={handleImageClick}> <p id="contentDrag">Drag And Drop Here</p></div>
                                            </div>
                                        </fieldset>
                                    </div>

                                    <div>
                                        <fieldset className="formFieldset">
                                            <legend>Resolution</legend>

                                            <div className="DIVBTNmand">
                                                <button id="ADD_REQUEST" type="button" className="BTNmand" name="ADD_REQUEST" onClick={() => { "undefined" }} style={{ margin: '5px' }}>Add Request</button>
                                            </div>
                                            <div className="DIVBTNmand">
                                                <button id="RESET" type="button" className="BTNmand" name="RESET" onClick={() => { "undefined" }} style={{ margin: '5px' }}>Reset</button>
                                            </div>
                                            <div className="DIVBTNmand">
                                                <button id="CANCEL" type="button" className="BTNmand" name="CANCEL" onClick={() => { "undefined" }} style={{ margin: '5px' }}>Cancel</button>
                                            </div>

                                        </fieldset>
                                    </div>
                                </div>
                            </div>
                            <div className="partSEClass" id="SEC3_PART2" >
                                <div id="SEC3_PART2_FGP6" block="BLK_NEW_INCIDENT">
                                    <div className="DIVTXTmand">
                                        <label htmlFor="INCIDENT_CATEGORY" className="LBLMan" >Category</label>
                                        <select id="INCIDENT_CATEGORY" type="select" className="TXTmand_Right" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_CATEGORY" mandatory="Y" modifiable="N" key_field="Y"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Select Category" value="Select Category">Select Category</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTmand">
                                        <label htmlFor="INCIDENT_SUB_CATEGORY" className="LBLMan" >Sub Category</label>
                                        <select id="INCIDENT_SUB_CATEGORY" type="select" className="TXTmand_Right" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_SUB_CATEGORY" mandatory="Y" modifiable="N" key_field="Y"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Select Sub Category" value="Select Sub Category">Select Sub Category</option>
                                        </select>
                                    </div>
                                    <div className="DIVTXTmand">
                                        <label htmlFor="INCIDENT_ITEM" className="LBLMan" >Item</label>
                                        <select id="INCIDENT_ITEM" type="select" className="TXTmand_Right" maxLength="20" dtype="VARCHAR2"   name="INCIDENT_ITEM" mandatory="Y" modifiable="N" key_field="Y"   >
                                            <option name="default" value="0">-Select-</option>
                                            <option name="Select Item" value="Select Item">Select Item</option>
                                        </select>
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
export default NewIncidentComponent