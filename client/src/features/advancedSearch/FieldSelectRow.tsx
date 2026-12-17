/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react'
import { Col } from 'react-bootstrap'

import { useAppDispatch } from '../../app/hooks'
import { conditionals } from '../../config/advancedSearch/conditionals'
import { scopeToAriaLabel } from '../../config/searchTypes'
import { getProperty } from '../../lib/advancedSearch/advancedSearchParser'
import { getSingleFieldDropdownOptions } from '../../lib/advancedSearch/stateManager'
import { addFieldSelection } from '../../redux/slices/advancedSearchSlice'
import { changeAutoFocusNextInput } from '../../redux/slices/currentSearchSlice'
import StyledInputGroupDiv from '../../styles/features/advancedSearch/InputGroup'

import AdvancedSearchDropdown from './Dropdown'
import RemoveButton from './RemoveButton'
import TextInput from './TextInput'
import DescriptiveText from './DescriptiveText'

interface IFieldSelectRowProps {
  stateId: string
  scope: string
  state: Record<string, any>
  parentStateId: string
  rowBgColor: string
  childInd?: number | undefined
  siblings?: Array<Record<string, any>> | undefined
  parentBgColor?: 'bg-white' | 'bg-light'
}

/**
 * Contains the components for selecting advanced search fields or entering a name string
 * @param {string} stateId current object's id
 * @param {string} scope the scope of the parent object
 * @param {Record<string, any>} state the current nested object within the advanced search state
 * @param {string} parentStateId id of the current nested object's parent object
 * @param {string} rowBgColor background color of the row
 * @param {('bg-white' | 'bg-light')} parentBgColor optional; background color of the parent row
 * @param {number | undefined} childInd optional; the array index of the object within a group
 * @param {Array<Record<string, any>> | undefined} siblings optional; array containing the list of children in a group
 * @returns {JSX.Element}
 */
const FieldSelectRow: React.FC<IFieldSelectRowProps> = ({
  stateId,
  scope,
  state,
  parentStateId,
  rowBgColor,
  childInd = undefined,
  siblings = undefined,
  parentBgColor,
}) => {
  const dispatch = useAppDispatch()
  const addOption = (selected: string): void => {
    dispatch(changeAutoFocusNextInput({ value: true }))
    dispatch(addFieldSelection({ scope, selected, stateId, parentBgColor }))
  }

  const ariaLabel = scopeToAriaLabel[scope]

  const siblingHasData = (
    group: Array<Record<string, any>> | undefined,
  ): boolean => {
    if (group === undefined) {
      return false
    }

    for (const childObj of group) {
      if (getProperty(childObj) !== '') {
        return true
      }
    }
    return false
  }

  return (
    <Col
      data-testid={`field-select-row-${stateId}${
        childInd ? `-${childInd}` : ''
      }`}
      aria-describedby="help-text"
    >
      <StyledInputGroupDiv
        className="px-0 d-flex align-content-start flex-nowrap"
        backgroundColor={rowBgColor}
      >
        <span className="w-100 d-flex py-2 ps-2">
          <AdvancedSearchDropdown
            dropdownType="multipleFieldSelection"
            options={conditionals}
            handleChange={addOption}
            className="multipleFieldSelection mx-0"
            dropdownHeaderText="have multiple fields"
            ariaLabel={`${ariaLabel} have multiple fields`}
            id={`multiple-fields-${stateId}`}
          />
          <div className="d-flex w-auto align-items-center">
            <DescriptiveText text="or" className="mx-2" />
          </div>
          <AdvancedSearchDropdown
            dropdownType="singleFieldSelection"
            options={getSingleFieldDropdownOptions(scope)}
            handleChange={addOption}
            className="singleFieldSelection ms-2"
            dropdownHeaderText="have a single field"
            ariaLabel={`${ariaLabel} single field selection`}
            id={`single-fields-${stateId}`}
            scope={scope}
          />
          <div className="d-flex w-auto align-items-center">
            <DescriptiveText text="or have name" className="me-2" />
          </div>
          <TextInput
            key={state.name}
            label="Enter a name"
            currentValue={state.name}
            field="name"
            stateId={stateId}
            scope={scope}
          />
        </span>
        {childInd !== undefined &&
          (childInd > 0 || siblingHasData(siblings)) && (
            <RemoveButton
              stateId={stateId}
              parentStateId={parentStateId}
              childInd={childInd}
            />
          )}
      </StyledInputGroupDiv>
    </Col>
  )
}

export default FieldSelectRow
