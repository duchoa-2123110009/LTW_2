package com.duchoa.example05.service.impl;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.duchoa.example05.config.UserInfoConfig;
import com.duchoa.example05.entity.User;
import com.duchoa.example05.exceptions.ResourceNofFoundException;
import com.duchoa.example05.repository.UserRepo;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UserRepo userRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<User> user = userRepo.findByEmail(username);

        return user.map(UserInfoConfig::new)
                .orElseThrow(() -> new ResourceNofFoundException("User", "email", username));
    }

}
