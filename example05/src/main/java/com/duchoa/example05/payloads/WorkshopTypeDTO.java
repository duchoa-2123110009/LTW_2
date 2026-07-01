package com.duchoa.example05.payloads;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class WorkshopTypeDTO {

    private Long workshopTypeId;
    private String workshopTypeName;
}
